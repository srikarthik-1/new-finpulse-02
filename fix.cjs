const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');
content = content.replace('return (    <header', 'return (    <>\n<header');
content = content.replace('</header>      <LinkAccountModal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} />  );};', '</header>\n      <LinkAccountModal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} />\n    </>\n  );\n};');
fs.writeFileSync('src/components/Header.tsx', content);
