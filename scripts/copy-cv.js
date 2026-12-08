const fs = require('fs');
const path = require('path');

const repositoryRoot = path.resolve(__dirname, '..');
const source = path.join(repositoryRoot, 'Filip_Ivanovic_CV.pdf');
const outputDirectory = path.join(repositoryRoot, 'build');
const destination = path.join(outputDirectory, 'Filip_Ivanovic_CV.pdf');

if (!fs.existsSync(source)) {
  throw new Error(`CV PDF not found: ${source}`);
}

fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(source, destination);
console.log(`Copied ${source} to ${destination}`);
