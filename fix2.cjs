const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');
content = content.replace(/<\/header>\s*<LinkAccountModal[^>]+>\s*\);\s*};/g, '</header><LinkAccountModal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} /></>);};');
content = content.replace(/return\s*\(\s*<header/g, 'return (<><header');
fs.writeFileSync('src/components/Header.tsx', content);
