const {test, before, after} = require('node:test');
const assert = require('node:assert/strict');
const {chromium} = require('@playwright/test');
const {createServer} = require('../server.cjs');
let server, browser, base;
before(async () => {
  server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({headless:true});
});
after(async () => { await browser?.close(); await new Promise(resolve => server?.close(resolve)); });
async function page(){
  const context = await browser.newContext({reducedMotion:'reduce'});
  const p = await context.newPage();
  await p.goto(base + '/eosb-calculator_0720.html');
  await p.selectOption('#reason','contract_end');
  await p.locator('#wage').fill('8000');
  await p.locator('#startDate').fill('2020-01-01');
  await p.locator('#endDate').fill('2024-12-31');
  return p;
}
test('security headers, route preservation, private files and methods', async () => {
  const response = await fetch(base + '/eosb-calculator_0720.html');
  assert.equal(response.status, 200);
  assert.match(await response.text(), /src="assets\/vendor\/pdf-lib.min.js" integrity="sha384-/);
  assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.match(response.headers.get('strict-transport-security'), /max-age=31536000/);
  for(const file of ['/.env','/package.json','/server.cjs','/.git/config','/assets/../package.json','/%2e%2e/package.json']){
    assert.equal((await fetch(base + file)).status,404);
  }
  assert.equal((await fetch(base, {method:'POST'})).status,405);
});
test('all three reasons retain expected five-year rewards, including Arabic', async () => {
  const p = await page();
  const cases = {resignation:13333.33, termination_cause:0, contract_end:20000};
  for(const [reason, reward] of Object.entries(cases)){
    await p.selectOption('#reason',reason); await p.click('#calcBtn');
    await p.locator('#result.show').waitFor();
    assert.equal(await p.locator('#calculatedRewardVal').textContent(), 'SAR '+reward.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}));
  }
  await p.click('#langToggle');
  assert.equal(await p.locator('html').getAttribute('dir'),'rtl');
  assert.match(await p.locator('#calculatedRewardVal').textContent(), /20,000.00/);
  await p.close();
});
test('rejects malformed, negative, infinite, over-limit values and unknown reasons', async () => {
  const p = await page();
  for(const [id,value] of [['wage','1e309'],['wage','1000000001'],['wage','-1'],['wage','12abc'],['vacationBalance','-1'],['gosiPercentage','101'],['additionalIncome','1e309'],['otherDeductions','1000000001'],['vacationBalance','36501']]){
    await p.evaluate(({id,value}) => {const el=document.getElementById(id); el.type='text'; el.value=value;}, {id,value});
    await p.click('#calcBtn');
    assert.equal(await p.locator('#error').isVisible(),true, `${id}: ${value}`);
    assert.equal(await p.locator('#result').isVisible(),false);
    await p.evaluate(id => {document.getElementById(id).value=id==='wage'?'8000':'0';},id);
  }
  assert.equal(await p.evaluate(() => readDate('2023-02-29')),null);
  await p.evaluate(() => {const option = new Option('bad','bad'); document.getElementById('reason').add(option); document.getElementById('reason').value='bad';});
  await p.click('#calcBtn'); assert.equal(await p.locator('#error').isVisible(),true);
  await p.close();
});
test('accepts leading decimal points, redundant decimal zeros and blank optional inputs', async () => {
  const p = await page();
  for(const values of [
    {vacationBalance:'22.36164',otherDeductions:'',additionalIncome:'',gosiPercentage:'9.75'},
    {vacationBalance:'.5',otherDeductions:'',additionalIncome:'',gosiPercentage:'9.75'},
    {vacationBalance:'15.000',otherDeductions:'500.000',additionalIncome:'1000.00',gosiPercentage:'9.750'},
    {vacationBalance:'',otherDeductions:'',additionalIncome:'',gosiPercentage:''}
  ]){
    for(const [id,value] of Object.entries(values)) await p.fill('#'+id,value);
    await p.click('#calcBtn');
    assert.equal(await p.locator('#error').isVisible(),false,JSON.stringify(values));
    await p.locator('#result.show').waitFor();
    assert.doesNotMatch(await p.locator('#totalVal').textContent(),/NaN|Infinity/);
    if(values.vacationBalance === '22.36164'){
      assert.equal(await p.locator('#vacationBalanceVal').textContent(),'SAR 5,963.10');
      assert.equal(await p.locator('#vacationBalance').inputValue(),'22.36164');
      assert.equal(await p.locator('#vacationBalance').evaluate(el=>el.validity.stepMismatch),false);
    }
  }
  await p.close();
});
test('invalid optional fields show specific errors, receive focus and recover after correction', async () => {
  const p = await page();
  for(const [id,value,label] of [
    ['vacationBalance','36500.00001','Vacation balance'],
    ['otherDeductions','1.005','Other deductions'],
    ['otherDeductions','-1','Other deductions'],
    ['additionalIncome','1000000001','Additional income'],
    ['gosiPercentage','101','GOSI percentage']
  ]){
    await p.fill('#'+id,value);
    await p.click('#calcBtn');
    assert.match(await p.locator('#error').textContent(),new RegExp(label));
    assert.equal(await p.locator('#'+id).getAttribute('aria-invalid'),'true');
    assert.match(await p.locator('#'+id).getAttribute('aria-describedby'),/\berror\b/);
    assert.equal(await p.evaluate(()=>document.activeElement.id),id);
    assert.equal(await p.locator('.adjustments').isVisible(),true);
    await p.fill('#'+id,'0');
    assert.equal(await p.locator('#error').isVisible(),false);
    assert.equal(await p.locator('#'+id).getAttribute('aria-invalid'),null);
    await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
  }
  await p.fill('#gosiPercentage','101'); await p.click('#calcBtn');
  await p.click('#langToggle');
  assert.match(await p.locator('#error').textContent(),/نسبة التأمينات/);
  assert.equal(await p.locator('#gosiPercentage').getAttribute('aria-invalid'),'true');
  await p.fill('#gosiPercentage','9.75');
  assert.equal(await p.locator('#gosiPercentage').getAttribute('aria-describedby'),'gosiSalaryHint');
  await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
  await p.close();
});
test('no third-party requests, no CSP violations, injected scripts are blocked', async () => {
  const p = await browser.newPage(); const requests=[];
  p.on('request', r=>requests.push(r.url()));
  await p.goto(base);
  await p.evaluate(() => {window.cspViolations=[]; document.addEventListener('securitypolicyviolation',e=>window.cspViolations.push(e.violatedDirective));});
  await p.selectOption('#reason','contract_end');
  await p.locator('#wage').fill('8000');
  assert.equal(await p.evaluate(() => typeof PDFLib.PDFDocument),'function');
  assert.deepEqual(await p.evaluate(() => window.cspViolations),[]);
  await p.evaluate(() => {const s=document.createElement('script');s.textContent='window.injected=true';document.body.append(s);});
  assert.equal(await p.evaluate(() => window.injected),undefined);
  assert.ok(requests.every(url=>url.startsWith(base)));
  await p.close();
});
test('stale results hidden and PDF works in both languages', async () => {
  const p = await page();
  await p.fill('#wage','48600'); // Basic + housing = 45,000, including capped PDF exports.
  for(const lang of ['en','ar']){
    if(lang==='ar') await p.click('#langToggle');
    await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
    assert.match(await p.locator('#gosiDeductionVal').textContent(),/4,387\.50/);
    const downloadPromise = p.waitForEvent('download');
    await p.click('#pdfExportBtn');
    const download=await downloadPromise;
    assert.equal(download.suggestedFilename(),'EOS-Benefit-Statement.pdf');
    require('node:fs').mkdirSync('output/pdf',{recursive:true});
    if(lang==='en') await download.saveAs('output/pdf/hala-benefit-statement.pdf');
    const bytes=require('node:fs').readFileSync(await download.path());
    const {PDFDocument}=require('pdf-lib'); const pdf=await PDFDocument.load(bytes);
    assert.equal(pdf.getForm().getFields().length,7);
    assert.equal(pdf.getPageCount(),3);
  }
  await p.locator('#wage').fill('9000');
  assert.equal(await p.locator('#result').isVisible(),false);
  await p.close();
});

test('GOSI cap reaches the statement and net pay for full months, terminations and new hires', async () => {
  const p = await page();
  await p.selectOption('#reason','termination_cause'); // Isolate salary minus GOSI in net pay.
  for(const fixture of [
    {wage:'48600',start:'2020-01-01',end:'2024-12-31',deduction:'4,387.50',net:'44,212.50'},
    {wage:'54000',start:'2020-01-01',end:'2024-12-31',deduction:'4,387.50',net:'49,612.50'},
    {wage:'54000',start:'2020-01-01',end:'2024-12-15',deduction:'2,122.98',net:'24,006.05'},
    {wage:'54000',start:'2024-12-17',end:'2024-12-31',deduction:'2,122.98',net:'24,006.05'},
    {wage:'54000',start:'2024-02-16',end:'2024-02-29',deduction:'2,118.10',net:'23,950.87'},
    {wage:'40500',start:'2020-01-01',end:'2024-12-31',deduction:'3,375.00',net:'37,125.00'}
  ]){
    await p.fill('#wage',fixture.wage);
    await p.fill('#startDate',fixture.start);
    await p.fill('#endDate',fixture.end);
    await p.fill('#gosiPercentage','9');
    await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
    assert.equal(await p.locator('#gosiDeductionVal').textContent(),'- SAR '+fixture.deduction);
    assert.equal(await p.locator('#totalVal').textContent(),'SAR '+fixture.net);
  }
  await p.close();
});

test('salary adjustments, resignation thresholds and keyboard submission', async () => {
  const p = await page();
  await p.fill('#vacationBalance','15');
  await p.fill('#additionalIncome','1000');
  await p.fill('#otherDeductions','500');
  await p.fill('#gosiPercentage','9');
  await p.locator('#gosiPercentage').press('Enter');
  await p.locator('#result.show').waitFor();
  assert.equal(await p.locator('#totalVal').textContent(),'SAR 31,833.33');
  await p.selectOption('#reason','resignation');
  for(const [years,factor] of [[1,0],[2,1/3],[4,1/3],[5,2/3],[9,2/3],[10,1],[12,1]]){
    await p.fill('#endDate',`${2019+years}-12-31`);
    await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
    const amount=(Math.min(years,5)*4000+Math.max(years-5,0)*8000)*factor;
    assert.equal(await p.locator('#calculatedRewardVal').textContent(),'SAR '+amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}));
  }
  await p.close();
});

test('responsive layout and WCAG AA automated checks in both languages and themes', async () => {
  const AxeBuilder = require('@axe-core/playwright').default;
  const fs = require('node:fs'); fs.mkdirSync('docs/screenshots',{recursive:true});
  const p = await page();
  const errors=[]; p.on('pageerror',e=>errors.push(e.message));
  for(const lang of ['en','ar']){
    if(lang==='ar') await p.click('#langToggle');
    for(const theme of ['light','dark']){
      await p.evaluate(theme=>applyTheme(theme==='dark'),theme);
      for(const width of [320,390,768,1440]){
        await p.setViewportSize({width,height:1000});
        await p.click('#calcBtn'); await p.locator('#result.show').waitFor();
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`${lang} ${theme} ${width}: overflow`);
        const result=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
        assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),[],`${lang} ${theme} ${width}`);
        await p.evaluate(()=>{document.activeElement?.blur(); window.scrollTo(0,0);});
        if(width===390 || width===1440) await p.screenshot({path:`docs/screenshots/${lang}-${theme}-${width}.png`,fullPage:true});
      }
    }
  }
  assert.deepEqual(errors,[]);
  await p.close();
});

test('200% text size, system theme, reduced motion, empty and error states', async () => {
  const p = await browser.newPage({viewport:{width:390,height:844},colorScheme:'dark',reducedMotion:'reduce'});
  await p.goto(base);
  assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');
  assert.equal(await p.locator('#emptyState').isVisible(),true);
  await p.click('#themeToggle');
  assert.equal(await p.locator('html').getAttribute('data-theme'),'light');
  // Use CSSOM because CSP intentionally rejects injected style elements.
  await p.evaluate(()=>document.documentElement.style.fontSize='200%');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
  await p.click('#calcBtn');
  assert.equal(await p.locator('#error').isVisible(),true);
  assert.equal(await p.locator('#result').isVisible(),false);
  assert.equal(await p.locator('#emptyState').isVisible(),true);
  await p.close();
});

test('HALA branding and both salary sections remain visible in either language',async()=>{
  const p=await page();
  for(const lang of ['en','ar']){
    if(lang==='ar') await p.click('#langToggle');
    assert.equal(await p.locator('.salary-details').evaluate(el=>el.tagName),'SECTION');
    assert.equal(await p.locator('.adjustments').evaluate(el=>el.tagName),'SECTION');
    for(const id of ['salaryBreakdownHeading','basicSalaryVal','housingAllowanceVal','transportationAllowanceVal','vacationBalance','gosiPercentage']) assert.equal(await p.locator('#'+id).isVisible(),true);
    assert.equal(await p.locator('.brand-logo:visible').evaluate(img=>img.complete && img.naturalWidth>0),true);
    if(lang==='en') for(const [id,label] of [['basicSalaryLabel','Basic salary'],['housingAllowanceLabel','Housing allowance'],['transportationAllowanceLabel','Transportation allowance']]) assert.equal(await p.locator('#'+id).textContent(),label);
  }
  await p.close();
});
