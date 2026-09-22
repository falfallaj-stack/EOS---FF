'use strict';

// Render from one immutable calculation snapshot so edited inputs cannot mix totals.
async function createStatementPDF(statement){
  const {PDFDocument, StandardFonts, rgb, decodeFromBase64} = PDFLib;
  const pdf = await PDFDocument.create();
  pdf.setTitle('HALA | End-of-Service Benefit Statement');
  pdf.setSubject('Estimated employee settlement');
  pdf.setCreator('HALA Service Benefits Calculator');
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const form = pdf.getForm();
  const color = hex => rgb(...hex.match(/\w\w/g).map(value => parseInt(value, 16) / 255));
  const green=color('009877'), deep=color('003D30'), mint=color('E2F5F1');
  const ink=color('142A24'), muted=color('4B625A'), line=color('C8DAD5'), white=rgb(1,1,1);
  const legalPages = typeof HALA_LEGAL_PAGES === 'undefined' ? [] : HALA_LEGAL_PAGES;
  const totalPages = 2 + legalPages.length;
  let page;
  const text=(value,x,y,size=10,font=regular,fill=ink)=>page.drawText(String(value),{x,y,size,font,color:fill});
  const right=(value,x,y,size=10,font=bold,fill=ink)=>text(value,x-font.widthOfTextAtSize(String(value),size),y,size,font,fill);
  const rule=y=>page.drawLine({start:{x:40,y},end:{x:555,y},thickness:.6,color:line});
  const money=value=>'SAR '+(Number(value) === 0 ? 0 : Number(value)).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const heading=(number,label,y)=>{ text(number,40,y,9,bold,green); text(label,62,y,11,bold,deep); rule(y-10); };
  const footer=number=>{ rule(54); text('Confidential employee settlement document',40,34,7.5,regular,muted); right(`${String(number).padStart(2,'0')} / ${String(totalPages).padStart(2,'0')}`,555,34,7.5,bold,deep); };
  const header=(title,subtitle)=>{
    page.drawRectangle({x:0,y:714,width:595,height:128,color:deep});
    page.drawRectangle({x:0,y:710,width:595,height:4,color:green});
    text('HALA',40,784,23,bold,white);
    right('EMPLOYEE SERVICES',555,803,8,bold,color('BDE8DF'));
    text(title,40,751,24,bold,white);
    text(subtitle,40,730,10,regular,color('BDE8DF'));
  };
  const field=(label,name,x,y,width)=>{
    text(label,x,y+25,8.5,regular,muted);
    const input=form.createTextField(name);
    input.setText('');
    input.addToPage(page,{x,y,width,height:20,backgroundColor:color('F4F8F7'),borderColor:line,borderWidth:.6,textColor:ink,font:regular});
    input.setFontSize(10);
  };

  page=pdf.addPage([595,842]);
  header('End-of-service statement','A clear view of your estimated final settlement.');
  page.drawRectangle({x:40,y:625,width:515,height:65,color:mint});
  text('TOTAL NET TO BE TRANSFERRED',56,670,8.5,bold,deep);
  const total=money(statement.netPayable);
  const totalSize=Math.min(26,470/bold.widthOfTextAtSize(total,1));
  text(total,56,638,totalSize,bold,deep);
  text('Service: '+statement.startVal+' to '+statement.endVal,40,606,9,regular,muted);
  right(`${statement.y}y  ${statement.m}m  ${statement.d}d`,555,606,9,regular,muted);
  heading('01','Employee information',578);
  field('Employee name','name',40,530,247);
  field('Job title','jobTitle',307,530,248);
  field('Department','department',40,489,247);
  field('Nationality','nationality',307,489,248);
  field('Employment ending reason','eosType',40,448,515);
  heading('02','Bank information',416);
  field('Bank name','bankName',40,368,247);
  field('IBAN','ibanNumber',307,368,248);
  page.drawRectangle({x:40,y:267,width:515,height:64,color:color('F4F8F7'),borderColor:line,borderWidth:.6});
  text('DOCUMENT CONTENTS',56,309,8,bold,green);
  text('Salary and settlement breakdown',56,287,10,bold,deep);
  text('Bilingual declarations and employee signature section',56,273,9,regular,muted);
  text('Estimate only. Confirm the final settlement with HR or HRSD.',40,88,8.5,bold,deep);
  text('Calculated using the selected service details and calculator assumptions.',40,74,8,regular,muted);
  footer(1);

  page=pdf.addPage([595,842]);
  header('Settlement breakdown','Salary components, entitlements and deductions.');
  heading('03','Total salary breakdown',680);
  page.drawRectangle({x:40,y:615,width:515,height:38,color:mint});
  text('TOTAL SALARY',54,638,8,bold,deep);
  right(money(statement.totalSalary),541,631,15,bold,deep);
  [['Basic salary',statement.basicSalary],['Housing allowance',statement.housingAllowance],['Transportation allowance',statement.transportationAllowance]].forEach(([label,value],index)=>{
    const y=594-index*24; text(label,50,y,9.5,regular,muted); right(money(value),545,y,10,bold,ink); rule(y-8);
  });
  heading('04','Settlement breakdown',500);
  page.drawRectangle({x:40,y:463,width:515,height:20,color:mint});
  text('DESCRIPTION',50,470,8,bold,deep); right('VALUE',545,470,8,bold,deep);
  const rows=[
    ['Full entitlement (Article 84)',money(statement.fullEOSB)],
    ['Calculated service benefit',money(statement.finalAmount)],
    ['Vacation balance (days)',`${Number(statement.vacationBalance).toLocaleString('en-US',{maximumFractionDigits:5})} days`],
    ['Unused vacation balance',money(statement.vacationBalanceAmount)],
    ['Final-month salary',money(statement.lastEntitlementSalary)],
    ['Additional income / compensation',money(statement.additionalIncome)],
    ['GOSI deduction',money(-statement.gosiDeduction)],
    ['Other deductions',money(-statement.otherDeductions)]
  ];
  rows.forEach(([label,value],index)=>{ const y=444-index*24; text(label,50,y,9.2,regular,muted); right(value,545,y,9.5,bold,ink); rule(y-8); });
  page.drawRectangle({x:40,y:222,width:515,height:48,color:deep});
  text('TOTAL NET TO BE TRANSFERRED',54,250,8,bold,color('BDE8DF'));
  right(money(statement.netPayable),541,236,16,bold,white);
  text('Full entitlement is the reference amount before applying the employment-ending rule.',40,184,8,regular,muted);
  text('The net transfer includes the calculated benefit, salary, other pay and deductions.',40,170,8,regular,muted);
  text('Generated '+new Date().toISOString().slice(0,10),40,74,8,regular,muted);
  footer(2);

  for(const encoded of legalPages){
    page=pdf.addPage([595,842]);
    const image=await pdf.embedPng(decodeFromBase64(encoded));
    page.drawImage(image,{x:0,y:0,width:595,height:842});
  }
  form.updateFieldAppearances(regular);
  return pdf.save();
}
