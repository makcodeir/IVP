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

// MathJax bundle (local deployment, no CDN).
copyDir(
  path.join(rootDir, "node_modules/mathjax"),
  path.join(distDir, "vendor/mathjax")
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

// Vazirmatn package files for local static hosting.
copyDir(
  path.join(rootDir, "node_modules/@fontsource/vazirmatn"),
  path.join(distDir, "vendor/fonts/vazirmatn")
);

// Align compiled font URLs to copied vendor path.
const tailwindCssPath = path.join(distDir, "tailwind.css");
if (fs.existsSync(tailwindCssPath)) {
  const css = fs.readFileSync(tailwindCssPath, "utf8");
  const rewrittenCss = css.replace(/url\(files\//g, "url(./vendor/fonts/vazirmatn/files/");
  fs.writeFileSync(tailwindCssPath, rewrittenCss, "utf8");
}

console.log("Assets copied to dist/ successfully.");
