const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');
content = content.replace(/finpulse_alerts_v2/g, 'finpulse_alerts_v3');
fs.writeFileSync('src/context/AppContext.tsx', content);
