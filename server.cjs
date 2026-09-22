'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {verifyPdfBundle, withPdfIntegrity} = require('./scripts/pdf-integrity.cjs');
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const publicFiles = new Map([
  ['/', ['eosb-calculator_0720.html', 'text/html; charset=utf-8']],
  ['/eosb-calculator_0720.html', ['eosb-calculator_0720.html', 'text/html; charset=utf-8']],
  ['/assets/styles.css', ['assets/styles.css', 'text/css; charset=utf-8']],
  ['/assets/app.js', ['assets/app.js', 'text/javascript; charset=utf-8']],
  ['/assets/gosi.js', ['assets/gosi.js', 'text/javascript; charset=utf-8']],
  ['/assets/brand.js', ['assets/brand.js', 'text/javascript; charset=utf-8']],
  ['/assets/legal/legal-pages.js', ['assets/legal/legal-pages.js', 'text/javascript; charset=utf-8']],
  ['/assets/pdf.js', ['assets/pdf.js', 'text/javascript; charset=utf-8']],
  ['/assets/brand/hala-logo.svg', ['assets/brand/hala-logo.svg', 'image/svg+xml']],
  ['/assets/brand/hala-logo-white.svg', ['assets/brand/hala-logo-white.svg', 'image/svg+xml']],
  ['/assets/brand/Tajawal-Regular.ttf', ['assets/brand/Tajawal-Regular.ttf', 'font/ttf']],
  ['/assets/brand/Tajawal-Bold.ttf', ['assets/brand/Tajawal-Bold.ttf', 'font/ttf']],
  ['/assets/vendor/pdf-lib.min.js', ['assets/vendor/pdf-lib.min.js', 'text/javascript; charset=utf-8']]
]);
function createServer(){
  verifyPdfBundle();
  return http.createServer((req,res) => {
    res.setHeader('Content-Security-Policy', CSP);
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cache-Control', 'no-store');
    if(!['GET','HEAD'].includes(req.method)){
      res.writeHead(405, {'Allow':'GET, HEAD'}); res.end(); return;
    }
    const file = publicFiles.get(req.url.split('?')[0]);
    if(!file){ res.writeHead(404); res.end(); return; }
    fs.readFile(path.join(__dirname, file[0]), (err, data) => {
      if(err){ res.writeHead(500); res.end(); return; }
      if(file[1].startsWith('text/html')) data = withPdfIntegrity(data.toString('utf8'));
      res.writeHead(200, {'Content-Type':file[1]});
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
}
if(require.main === module){
  const port = Number(process.env.PORT || 4173);
  createServer().listen(port, '127.0.0.1', () => console.log(`Calculator: http://127.0.0.1:${port}`));
}
module.exports = {createServer, CSP};
