const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, 'src');
const dirs = ['types', 'components', 'hooks', 'utils'];

dirs.forEach(dir => {
  const fullPath = path.join(basePath, dir);
  try {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created: ${fullPath}`);
  } catch (err) {
    console.error(`✗ Failed to create ${fullPath}: ${err.message}`);
  }
});
