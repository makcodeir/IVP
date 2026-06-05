// Copies local vendor/font assets into dist for static hosting.
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyFile(sourcePath, destinationPath) {
  ensureDir(path.dirname(destinationPath));
  fs.copyFileSync(sourcePath, destinationPath);
}

function copyDir(sourceDir, destinationDir) {
  ensureDir(destinationDir);
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const destinationPath = path.join(destinationDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, destinationPath);
    } else {
      copyFile(sourcePath, destinationPath);
    }
  }
}

function copyIfExists(sourcePath, destinationPath) {
  if (fs.existsSync(sourcePath)) {
    copyFile(sourcePath, destinationPath);
  }
}

ensureDir(distDir);
copyFile(path.join(rootDir, "index.html"), path.join(distDir, "index.html"));

// Font Awesome CSS + webfonts.
copyFile(
  path.join(rootDir, "node_modules/@fortawesome/fontawesome-free/css/all.min.css"),
  path.join(distDir, "vendor/fontawesome/css/all.min.css")
);
copyDir(
  path.join(rootDir, "node_modules/@fortawesome/fontawesome-free/webfonts"),
  path.join(distDir, "vendor/fontawesome/webfonts")
);

// KaTeX CSS + JS + auto-render + fonts.
copyFile(
  path.join(rootDir, "node_modules/katex/dist/katex.min.css"),
  path.join(distDir, "vendor/katex/katex.min.css")
);
copyFile(
  path.join(rootDir, "node_modules/katex/dist/katex.min.js"),
  path.join(distDir, "vendor/katex/katex.min.js")
);
copyFile(
  path.join(rootDir, "node_modules/katex/dist/contrib/auto-render.min.js"),
  path.join(distDir, "vendor/katex/contrib/auto-render.min.js")
);
copyDir(
  path.join(rootDir, "node_modules/katex/dist/fonts"),
  path.join(distDir, "vendor/katex/fonts")
);

// Chart.js UMD build.
copyIfExists(
  path.join(rootDir, "node_modules/chart.js/dist/chart.umd.min.js"),
  path.join(distDir, "vendor/chart.js/chart.umd.min.js")
);
copyIfExists(
  path.join(rootDir, "node_modules/chart.js/dist/chart.umd.js"),
  path.join(distDir, "vendor/chart.js/chart.umd.js")
);

// Vazirmatn font files referenced by Tailwind output.
copyDir(
  path.join(rootDir, "node_modules/@fontsource/vazirmatn/files"),
  path.join(distDir, "files")
);

console.log("Assets copied to dist/ successfully.");
