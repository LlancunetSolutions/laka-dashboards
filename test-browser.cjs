const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),script=fs.readFileSync(path.join(__dirname,'widget/test-browser.js'),'utf8');
fs.writeFileSync(path.join(__dirname,'.qa-browser.html'),html.replace('</head>','<script>'+script+'</script></head>'));
console.log('Open .qa-browser.html in a browser; expect data-qa=PASS.');
