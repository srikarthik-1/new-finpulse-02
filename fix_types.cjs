const fs = require('fs');
let code = fs.readFileSync('src/types.ts', 'utf8');

code = code.replace(
  "  currency: '₹' | '$' | '€' | '£';",
  "  currency: '₹' | '$' | '€' | '£';\n  language: string;"
);

fs.writeFileSync('src/types.ts', code);
