import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();

test('src/app/+html.tsx exists and configures viewport-fit=cover and iOS status bar meta tags', () => {
  const htmlPath = path.join(ROOT_DIR, 'src/app/+html.tsx');
  assert.ok(fs.existsSync(htmlPath), 'src/app/+html.tsx must exist');

  const content = fs.readFileSync(htmlPath, 'utf8');
  assert.match(content, /viewport-fit=cover/, 'Must declare viewport-fit=cover to enable proper iOS Safari insets');
  assert.match(content, /name="apple-mobile-web-app-status-bar-style"/, 'Must include Apple status bar meta tag');
  assert.match(content, /localStorage\.getItem\(['"]colorScheme['"]\)/, 'Must initialize colorScheme before first paint to prevent theme FOUC');
});

test('Modals use animationType="none" to prevent React Native Web CSS keyframe FOUC and backdrop delay', () => {
  const modalFiles = [
    'src/components/typeScriptXML/MainMenu.tsx',
    'src/components/typeScriptXML/ColorsMenu.tsx',
    'src/components/typeScriptXML/HistoryModal.tsx',
  ];

  for (const relPath of modalFiles) {
    const fullPath = path.join(ROOT_DIR, relPath);
    assert.ok(fs.existsSync(fullPath), `${relPath} must exist`);

    const content = fs.readFileSync(fullPath, 'utf8');
    assert.doesNotMatch(
      content,
      /animationType=["']fade["']/,
      `${relPath} must not use animationType="fade" (causes RNW CSS keyframe flicker/FOUC)`
    );
    assert.match(
      content,
      /animationType=["']none["']/,
      `${relPath} must use animationType="none"`
    );
  }
});

test('Modal overlays avoid touching (0, 0) on Web to prevent iOS Safari from freezing theme-color', () => {
  const modalFiles = [
    'src/components/typeScriptXML/MainMenu.tsx',
    'src/components/typeScriptXML/ColorsMenu.tsx',
    'src/components/typeScriptXML/HistoryModal.tsx',
  ];

  for (const relPath of modalFiles) {
    const fullPath = path.join(ROOT_DIR, relPath);
    const content = fs.readFileSync(fullPath, 'utf8');

    assert.match(
      content,
      /marginTop:\s*4/,
      `${relPath} styles.modalOverlay must include marginTop: 4 on web to bypass Safari fixed element chrome tint lock`
    );
  }
});

test('applyWebThemeColor updates meta[name="theme-color"], root element and triggers WebKit resize', () => {
  const colorScriptsPath = path.join(ROOT_DIR, 'src/components/typeScriptXML/ColorScripts.tsx');
  const content = fs.readFileSync(colorScriptsPath, 'utf8');

  assert.match(content, /meta\.setAttribute\(['"]content['"],\s*bg\)/, 'Must update meta theme-color content dynamically');
  assert.match(content, /document\.getElementById\(['"]root['"]\)/, 'Must update #root element background color');
  assert.match(content, /window\.dispatchEvent\(new Event\(['"]resize['"]\)\)/, 'Must dispatch resize event to notify WebKit/Safari');
});

test('CalculatorBody WEB_SAFE_AREA includes bottom inset for landscape home indicator', () => {
  const bodyPath = path.join(ROOT_DIR, 'src/components/typeScriptXML/CalculatorBody.tsx');
  const content = fs.readFileSync(bodyPath, 'utf8');

  assert.match(
    content,
    /paddingBottom:\s*["']env\(safe-area-inset-bottom\)["']/,
    'CalculatorBody WEB_SAFE_AREA must include paddingBottom env(safe-area-inset-bottom)'
  );
});

