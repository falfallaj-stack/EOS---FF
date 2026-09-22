const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('@playwright/test');
const {PDFDocument} = require('pdf-lib');

test('local HTML exports an actual PDF offline in English and Arabic',async()=>{
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage({offline:true,reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    await page.goto(pathToFileURL(path.join(__dirname,'../eosb-calculator_0720.html')).href);
    assert.equal(await page.evaluate(()=>typeof PDFLib.PDFDocument),'function');
    await page.fill('#wage','48600');
    await page.fill('#startDate','2020-01-01');
    await page.fill('#endDate','2024-12-31');
    await page.fill('#vacationBalance','22.36164');
    for(const language of ['en','ar']){
      if(language==='ar') await page.click('#langToggle');
      await page.click('#calcBtn');
      await page.locator('#result.show').waitFor();
      const pending=page.waitForEvent('download');
      await page.click('#pdfExportBtn');
      const download=await pending;
      assert.equal(download.suggestedFilename(),'EOS-Benefit-Statement.pdf');
      assert.equal(await download.failure(),null);
      const pdf=await PDFDocument.load(fs.readFileSync(await download.path()));
      assert.equal(pdf.getPageCount(),7);
      assert.equal(pdf.getForm().getFields().length,7);
      assert.equal(await page.locator('#error').isVisible(),false);
      assert.equal(await page.locator('#pdfExportBtn').isEnabled(),true);
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
});
