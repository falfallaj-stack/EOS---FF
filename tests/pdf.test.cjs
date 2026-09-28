const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
// Use the actual vendored browser library and scripts in one realm.
const context=vm.createContext({setTimeout,clearTimeout,console});
for(const file of ['assets/vendor/pdf-lib.min.js','assets/brand.js','assets/legal/legal-pages.js','assets/pdf.js']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context,{filename:file});
}
const base={netPayable:165438.3568,fullEOSB:121500,finalAmount:121500,vacationBalance:22.36164,vacationBalanceAmount:36225.8568,lastEntitlementSalary:12100,additionalIncome:0,gosiDeduction:4387.50,otherDeductions:0,totalSalary:48600,basicSalary:36000,housingAllowance:9000,transportationAllowance:3600,startVal:'2020-01-01',endVal:'2024-12-31',y:5,m:0,d:0};

test('branded PDF exports three settlement, legal and signature pages with editable fields',async()=>{
  const bytes=await vm.runInContext(`createStatementPDF(${JSON.stringify(base)})`,context);
  const {PDFDocument}=require('pdf-lib');
  const pdf=await PDFDocument.load(Buffer.from(bytes));
  assert.equal(pdf.getPageCount(),3);
  assert.match(pdf.getTitle(),/HALA/);
  const fields=pdf.getForm().getFields();
  assert.deepEqual(fields.map(f=>f.getName()).sort(),['name','jobTitle','department','nationality','eosType','bankName','ibanNumber'].sort());
  for(const field of fields){
    assert.ok(field.acroField.getDefaultAppearance(),field.getName());
    assert.ok(field.acroField.getWidgets()[0].getAppearances()?.normal,field.getName());
  }
  fs.mkdirSync(path.join(__dirname,'../output/pdf'),{recursive:true});
  fs.writeFileSync(path.join(__dirname,'../output/pdf/hala-benefit-statement.pdf'),bytes);
  const name=pdf.getForm().getTextField('name');
  name.setText('Sample Employee');
  const saved=await pdf.save();
  const reopened=await PDFDocument.load(saved);
  assert.equal(reopened.getForm().getTextField('name').getText(),'Sample Employee');
});

test('PDF handles zero, negative and large final settlements',async()=>{
  for(const netPayable of [0,-500,123456789012.34]){
    const bytes=await vm.runInContext(`createStatementPDF(${JSON.stringify({...base,netPayable})})`,context);
    const pdf=await require('pdf-lib').PDFDocument.load(Buffer.from(bytes));
    assert.equal(pdf.getPageCount(),3);
    assert.equal(pdf.getForm().getFields().length,7);
  }
});

test('export handler creates an attached download link and restores its button',async()=>{
  const app=fs.readFileSync(path.join(__dirname,'../assets/app.js'),'utf8');
  const handler=app.slice(app.indexOf('async function exportPDF(){'),app.indexOf('\nconst UI_STRINGS'));
  const button={disabled:false},error={style:{},textContent:''};
  let attached=false,clicked=false,removed=false,revoked=false;
  context.Blob=Blob;
  context.URL={createObjectURL:blob=>{assert.ok(blob.size>1000);return 'blob:test';},revokeObjectURL:url=>{assert.equal(url,'blob:test');revoked=true;}};
  context.document={
    getElementById:id=>id==='pdfExportBtn'?button:error,
    createElement:()=>({click(){assert.equal(attached,true);assert.equal(this.download,'EOS-Benefit-Statement.pdf');clicked=true;},remove(){removed=true;}}),
    body:{appendChild(){attached=true;}}
  };
  context.setTimeout=callback=>callback();
  await vm.runInContext(`let lastCalculation=${JSON.stringify(base)}; let currentLang='en'; ${handler}; exportPDF();`,context);
  assert.equal(clicked,true);
  assert.equal(removed,true);
  assert.equal(revoked,true);
  assert.equal(button.disabled,false);
  assert.equal(error.textContent,'');
});

 test('PDF refuses incomplete declarations instead of exporting a partial statement', async()=>{
  const isolated=vm.createContext({setTimeout,clearTimeout,console});
  for(const file of ['assets/vendor/pdf-lib.min.js','assets/brand.js','assets/pdf.js']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),isolated);
  }
  await assert.rejects(vm.runInContext(`createStatementPDF(${JSON.stringify(base)})`,isolated), /complete three-page statement assets/);
});
