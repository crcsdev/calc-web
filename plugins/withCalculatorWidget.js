/**
 * withCalculatorWidget.js
 *
 * An Expo Config Plugin that installs the Android Home Screen Calculator Widget.
 *
 * Why a Config Plugin?
 * Expo uses Continuous Native Generation (CNG). When you run `npx expo prebuild` or
 * build with EAS, the native `android/` directory is generated from scratch.
 * A Config Plugin guarantees that:
 * 1. The <receiver> tag for CalculatorWidgetProvider is added to AndroidManifest.xml.
 * 2. Widget layouts, drawables, and XML info are copied to android/app/src/main/res/.
 * 3. CalculatorWidgetProvider.kt is placed in android/app/src/main/java/lat/calc/app/.
 *
 * All of this happens automatically without hand-editing native code.
 */

const {
  withAndroidManifest,
  withDangerousMod,
  createRunOncePlugin,
} = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

const RECEIVER_NAME = ".CalculatorWidgetProvider";
const ACTION_APPWIDGET_UPDATE = "android.appwidget.action.APPWIDGET_UPDATE";
const ACTION_WIDGET_KEY = "lat.calc.app.ACTION_WIDGET_KEY";

/**
 * Adds the widget receiver and meta-data to AndroidManifest.xml
 */
const withWidgetManifest = (config) => {
  return withAndroidManifest(config, async (manifestConfig) => {
    const mainApplication = manifestConfig.modResults.manifest.application[0];

    // Ensure receivers array exists
    if (!mainApplication.receiver) {
      mainApplication.receiver = [];
    }

    // Check if the receiver is already added
    const alreadyAdded = mainApplication.receiver.some(
      (r) => r.$?.["android:name"] === RECEIVER_NAME
    );

    if (!alreadyAdded) {
      mainApplication.receiver.push({
        $: {
          "android:name": RECEIVER_NAME,
          "android:exported": "true",
        },
        "intent-filter": [
          {
            action: [
              { $: { "android:name": ACTION_APPWIDGET_UPDATE } },
              { $: { "android:name": ACTION_WIDGET_KEY } },
            ],
          },
        ],
        "meta-data": [
          {
            $: {
              "android:name": "android.appwidget.provider",
              "android:resource": "@xml/calculator_widget_info",
            },
          },
        ],
      });
    }

    return manifestConfig;
  });
};

/**
 * Copies the native layout, drawables, XML metadata, and Kotlin source into the generated Android project.
 */
const withWidgetFiles = (config) => {
  return withDangerousMod(config, [
    "android",
    async (dangerousConfig) => {
      const projectRoot = dangerousConfig.modRequest.projectRoot;
      const platformRoot = dangerousConfig.modRequest.platformProjectRoot;

      const widgetSourceDir = path.join(projectRoot, "widget-native");
      const resTargetDir = path.join(platformRoot, "app", "src", "main", "res");

      // 1. Copy XML resources (xml, layout, drawable)
      const resCategories = ["xml", "layout", "drawable"];
      for (const category of resCategories) {
        const sourceCatDir = path.join(widgetSourceDir, "res", category);
        const targetCatDir = path.join(resTargetDir, category);

        if (fs.existsSync(sourceCatDir)) {
          fs.mkdirSync(targetCatDir, { recursive: true });
          const files = fs.readdirSync(sourceCatDir);
          for (const file of files) {
            fs.copyFileSync(
              path.join(sourceCatDir, file),
              path.join(targetCatDir, file)
            );
          }
        }
      }

      // 2. Copy CalculatorWidgetProvider.kt into package directory
      const packageName = config.android?.package || "lat.calc.app";
      const packagePath = packageName.replace(/\./g, "/");
      const kotlinTargetDir = path.join(
        platformRoot,
        "app",
        "src",
        "main",
        "java",
        packagePath
      );

      fs.mkdirSync(kotlinTargetDir, { recursive: true });

      const kotlinSourceFile = path.join(
        widgetSourceDir,
        "CalculatorWidgetProvider.kt"
      );
      const kotlinTargetFile = path.join(
        kotlinTargetDir,
        "CalculatorWidgetProvider.kt"
      );

      if (fs.existsSync(kotlinSourceFile)) {
        fs.copyFileSync(kotlinSourceFile, kotlinTargetFile);
      }

      return dangerousConfig;
    },
  ]);
};

/**
 * Main plugin function
 */
const withCalculatorWidget = (config) => {
  return withWidgetFiles(withWidgetManifest(config));
};

module.exports = createRunOncePlugin(
  withCalculatorWidget,
  "withCalculatorWidget",
  "1.0.0"
);

