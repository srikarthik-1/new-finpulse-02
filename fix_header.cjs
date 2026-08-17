const fs = require('fs');
let code = fs.readFileSync('src/components/Header.tsx', 'utf8');

// fix broken jsx
const idx = code.lastIndexOf('</header>');
if (idx > -1) {
  code = code.substring(0, idx + 9); // truncate
  code += '\n      <LinkAccountModal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} />\n    </>\n  );\n};\n';
}
code = code.replace(/return\s*\(\s*<header/g, 'return (\n    <>\n      <header');
code = code.replace('return (    <><header', 'return (\n    <>\n      <header');

fs.writeFileSync('src/components/Header.tsx', code);
