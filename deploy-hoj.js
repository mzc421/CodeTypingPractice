const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, 'dist');
const hojDir = path.resolve(__dirname, '..', 'HOJ', 'hoj-vue', 'public', 'typing-practice');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${entry.name}`);
    }
  }
}

console.log('Deploying typing-practice to HOJ project...');
console.log(`Source: ${distDir}`);
console.log(`Target: ${hojDir}`);

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory not found. Run "npm run build" first.');
  process.exit(1);
}

copyDir(distDir, hojDir);
console.log('Deployment completed successfully!');
