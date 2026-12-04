import fs from 'node:fs';
let html=fs.readFileSync('src/template.html','utf8');html=html.replace('/*STYLE*/',()=>fs.readFileSync('src/compiled.css','utf8')).replace('/*DATA*/',()=>fs.readFileSync('src/data.js','utf8')).replace('/*COMPETITORS*/',()=>fs.readFileSync('src/competitors.js','utf8')).replace('/*APP*/',()=>fs.readFileSync('src/app.js','utf8')).replace('/*STUDIO*/',()=>fs.readFileSync('src/studio.js','utf8')).replace('/*ALPINE*/',()=>fs.readFileSync('node_modules/alpinejs/dist/cdn.min.js','utf8'));fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);

fs.mkdirSync('docs',{recursive:true});fs.copyFileSync('dist/index.html','docs/index.html');fs.writeFileSync('docs/.nojekyll','');
