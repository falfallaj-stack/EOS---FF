const fs = require('node:fs');
const {verifyPdfBundle, withPdfIntegrity} = require('./pdf-integrity.cjs');
verifyPdfBundle();
fs.mkdirSync('dist/assets/vendor', {recursive:true});
for(const file of ['eosb-calculator_0720.html','_headers','assets/app.js','assets/gosi.js','assets/styles.css','assets/vendor/pdf-lib.min.js','assets/vendor/pdf-lib.LICENSE.md']){
  fs.copyFileSync(file, 'dist/'+file);
}
fs.cpSync('assets/brand','dist/assets/brand',{recursive:true});
fs.cpSync('assets/legal','dist/assets/legal',{recursive:true});
for(const file of ['brand.js','pdf.js']) fs.copyFileSync('assets/'+file,'dist/assets/'+file);
const hostedHtml = withPdfIntegrity(fs.readFileSync('eosb-calculator_0720.html','utf8'));
fs.writeFileSync('dist/eosb-calculator_0720.html', hostedHtml);
fs.writeFileSync('dist/index.html', hostedHtml);
console.log('Public static files staged in dist; original HTML route retained.');
