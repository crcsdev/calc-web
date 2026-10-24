const { withAndroidManifest, withDangerousMod } = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

const SOURCE_DIR = "widget-native";
const PROVIDER = "CalculatorWidgetProvider";

// Name of the widget info file in res/xml, without the extension.
const getInfoName = (projectRoot) => {
  const xmlDir = path.join(projectRoot, SOURCE_DIR, "res", "xml");
  const file = fs.readdirSync(xmlDir).find((name) => name.endsWith(".xml"));
  if (!file) throw new Error(`No widget info file found in ${xmlDir}`);
  return path.basename(file, ".xml");
};

// Copies res/ and the Kotlin provider into the native Android project.
const withWidgetFiles = (config) =>
  withDangerousMod(config, [
    "android",
    (cfg) => {
      const { projectRoot, platformProjectRoot } = cfg.modRequest;
      const main = path.join(platformProjectRoot, "app", "src", "main");
      const packageDir = cfg.android.package.split(".").join(path.sep);

      fs.cpSync(path.join(projectRoot, SOURCE_DIR, "res"), path.join(main, "res"), {
        recursive: true,
      });

      const javaDir = path.join(main, "java", packageDir);
      fs.mkdirSync(javaDir, { recursive: true });
      fs.copyFileSync(
        path.join(projectRoot, SOURCE_DIR, `${PROVIDER}.kt`),
        path.join(javaDir, `${PROVIDER}.kt`)
      );
      return cfg;
    },
  ]);

// Registers the widget receiver in AndroidManifest.xml.
const withWidgetManifest = (config) =>
  withAndroidManifest(config, (cfg) => {
    const app = cfg.modResults.manifest.application[0];
    const infoName = getInfoName(cfg.modRequest.projectRoot);
    const name = `.${PROVIDER}`;

    app.receiver = app.receiver ?? [];
    if (!app.receiver.some((item) => item.$["android:name"] === name)) {
      app.receiver.push({
        $: { "android:name": name, "android:exported": "true" },
        "intent-filter": [
          { action: [{ $: { "android:name": "android.appwidget.action.APPWIDGET_UPDATE" } }] },
        ],
        "meta-data": [
          {
            $: {
              "android:name": "android.appwidget.provider",
              "android:resource": `@xml/${infoName}`,
            },
          },
        ],
      });
    }
    return cfg;
  });

module.exports = (config) => withWidgetManifest(withWidgetFiles(config));