const fs = require('node:fs');
fs.mkdirSync('dist/assets/vendor', {recursive:true});
for(const file of ['eosb-calculator_0720.html','_headers','assets/app.js','assets/gosi.js','assets/styles.css','assets/vendor/pdf-lib.min.js','assets/vendor/pdf-lib.LICENSE.md']){
  fs.copyFileSync(file, 'dist/'+file);
}
fs.copyFileSync('eosb-calculator_0720.html','dist/index.html');
console.log('Public static files staged in dist; original HTML route retained.');
