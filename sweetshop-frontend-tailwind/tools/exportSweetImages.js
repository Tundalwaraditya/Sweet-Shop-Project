const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const utilsFile = path.join(projectRoot, 'src', 'utils', 'sweetImages.js');
const assetsDir = path.join(projectRoot, 'src', 'assets');
const outDir = path.join(projectRoot, 'public', 'sweet-images');

function readImports(file) {
  const content = fs.readFileSync(file, 'utf8');
  const re = /from\s+"\.\.\/assets\/(.+?)"/g;
  const files = [];
  let m;
  while ((m = re.exec(content)) !== null) files.push(m[1]);
  return files;
}

function ensureOut() {
  fs.mkdirSync(outDir, { recursive: true });
}

function copyFiles(files) {
  const copied = [];
  const missing = [];
  files.forEach((f) => {
    const src = path.join(assetsDir, f);
    const dest = path.join(outDir, f);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      copied.push(f);
    } else {
      missing.push(f);
    }
  });
  return { copied, missing };
}

function main() {
  if (!fs.existsSync(utilsFile)) {
    console.error('Could not find', utilsFile);
    process.exit(1);
  }

  const files = readImports(utilsFile);
  if (!files.length) {
    console.log('No image imports found in', utilsFile);
    return;
  }

  ensureOut();
  const { copied, missing } = copyFiles(files);

  console.log('Export complete.');
  console.log('Copied:', copied.length);
  copied.forEach((f) => console.log('  -', f));
  if (missing.length) {
    console.log('\nMissing:', missing.length);
    missing.forEach((f) => console.log('  -', f));
    console.log('\nThose missing files were referenced in', utilsFile, 'but not found in', assetsDir);
  }
}

main();
