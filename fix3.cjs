const fs = require('fs');
let code = fs.readFileSync('src/components/Header.tsx', 'utf8');

code = code.replace(/return\s*\(\s*<>\s*<button/g, 'return ( <button');

fs.writeFileSync('src/components/Header.tsx', code);
