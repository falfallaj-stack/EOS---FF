const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const integrity = 'sha384-weMABwrltA6jWR8DDe9Jp5blk+tZQh7ugpCsF3JwSA53WZM9/14PjS5LAJNHNjAI';
function verifyPdfBundle(file = path.join(__dirname,'../assets/vendor/pdf-lib.min.js')){
  const actual = 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(file)).digest('base64');
  if(actual !== integrity) throw new Error('PDF bundle integrity verification failed. Restore the pinned pdf-lib 1.17.1 bundle.');
}
function withPdfIntegrity(html){
  return html.replace(/<script defer src="assets\/vendor\/pdf-lib.min.js"[^>]*>/,
    `<script defer src="assets/vendor/pdf-lib.min.js" integrity="${integrity}">`);
}
module.exports = {integrity, verifyPdfBundle, withPdfIntegrity};
