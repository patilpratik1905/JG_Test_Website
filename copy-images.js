const fs = require('fs');
const path = require('path');

const src1 = "C:\\Users\\prati\\.gemini\\antigravity\\brain\\4875ddd5-bfeb-4b79-8453-f1893e635c5e\\industrial_main_1776074403754.png";
const src2 = "C:\\Users\\prati\\.gemini\\antigravity\\brain\\4875ddd5-bfeb-4b79-8453-f1893e635c5e\\industrial_secondary_1776074430719.png";
const outDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

fs.copyFileSync(src1, path.join(outDir, 'industrial_main.png'));
fs.copyFileSync(src2, path.join(outDir, 'industrial_secondary.png'));
console.log('Images successfully copied to ' + outDir);
