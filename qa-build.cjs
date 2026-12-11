const fs = require('node:fs');
const delay = 5;
console.log('QA 144215 build: waiting', delay, 'seconds');
setTimeout(() => {
 fs.mkdirSync('public', {recursive:true});
 fs.writeFileSync('public/index.html', '<!doctype html><title>QA 144215</title>QA 144215 updated reopened PR');
 console.log('QA 144215 build complete');
}, delay * 1000);
