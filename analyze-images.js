const fs = require('fs');
const path = require('path');
const dirs = ['components', 'app', 'lib', 'scripts'];
const imageMap = {};

function scan(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scan(fullPath);
    } else if (fullPath.match(/\.(tsx|ts|mjs)$/)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const matches = content.match(/\/assets\/images\/[^"'\`]+(png|jpeg|jpg)/g);
      if (matches) {
        for (const match of matches) {
          if (!imageMap[match]) imageMap[match] = [];
          imageMap[match].push(fullPath.replace(/\\/g, '/'));
        }
      }
    }
  }
}

dirs.forEach(d => scan(path.join('d:/projects/gqs-project/gqs', d)));

let output = '# Repeated Images Analysis\n\n';

for (const [img, paths] of Object.entries(imageMap)) {
  const uniquePaths = [...new Set(paths)];
  if (uniquePaths.length > 1) {
    output += `## ${img}\nUsed in ${uniquePaths.length} locations:\n`;
    uniquePaths.forEach(p => {
      output += `- ${p.split('gqs-project/gqs/')[1]}\n`;
    });
    output += '\n';
  }
}

fs.writeFileSync('d:/projects/gqs-project/gqs/image-analysis.md', output);
console.log('Analysis written to image-analysis.md');
