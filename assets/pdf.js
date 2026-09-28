'use strict';

// Render from one immutable calculation snapshot so edited inputs cannot mix totals.
async function createStatementPDF(statement){
  const {PDFDocument, StandardFonts, rgb, decodeFromBase64} = PDFLib;
  if(typeof HALA_LEGAL_PAGES === 'undefined' || HALA_LEGAL_PAGES.length !== 2){
    throw new Error('The complete three-page statement assets are unavailable. Please reload and try again.');
  }
  const pdf = await PDFDocument.create();
  pdf.setTitle('HALA | End-of-Service Benefit Statement');
  pdf.setSubject('Estimated employee settlement');
  pdf.setCreator('HALA Service Benefits Calculator');
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const form = pdf.getForm();
  const color = hex => rgb(...hex.match(/\w\w/g).map(value => parseInt(value, 16) / 255));
  const green=color('007A5F'), deep=color('003D30'), mint=color('E2F5F1');
  const ink=color('142A24'), muted=color('465F56'), line=color('DBE8E2'), white=rgb(1,1,1), bg=color('F5F9F7');
  let page;
  const text=(value,x,y,size=10,font=regular,fill=ink)=>page.drawText(String(value),{x,y,size,font,color:fill});
  const right=(value,x,y,size=10,font=bold,fill=ink)=>text(value,x-font.widthOfTextAtSize(String(value),size),y,size,font,fill);
  const rule=y=>page.drawLine({start:{x:36,y},end:{x:559,y},thickness:.6,color:line});
  const money=value=>'SAR '+(Number(value) === 0 ? 0 : Number(value)).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const fit=(value,maxSize,width)=>Math.min(maxSize,width/bold.widthOfTextAtSize(value,1));
  const card=(x,y,width,height,fill=white,r=12)=>{
    page.drawSvgPath(`M ${r} 0 H ${width-r} Q ${width} 0 ${width} ${r} V ${height-r} Q ${width} ${height} ${width-r} ${height} H ${r} Q 0 ${height} 0 ${height-r} V ${r} Q 0 0 ${r} 0 Z`,{x,y:y+height,color:fill});
  };
  const heading=(number,label,y)=>{
    page.drawCircle({x:49,y:y+3,size:11,color:mint});
    text(number,43,y,8,bold,green); text(label,68,y,11,bold,deep);
  };
  const footer=number=>{
    rule(43);
    text('Service benefits calculator',36,27,7.5,bold,muted);
    text('Confidential employee settlement',216,27,7.5,regular,muted);
    right(`${String(number).padStart(2,'0')} / 03`,559,27,8,bold,green);
  };
  const header=(title,subtitle)=>{
    // Reuse the website's official vector logo, navigation, and rounded hero.
    for(const path of HALA_LOGO.paths) page.drawSvgPath(path,{x:36,y:816,scale:1,color:green});
    text('Service benefits',139,797,10,regular,muted);
    right('EMPLOYEE SERVICES',559,797,8,bold,green);
    rule(777);
    card(36,682,523,78,deep,16);
    text(title,52,728,22,bold,white);
    text(subtitle,52,704,9,regular,color('E2F5F1'));
  };
  const field=(label,name,x,y,width)=>{
    text(label,x,y+24,8,regular,muted);
    const input=form.createTextField(name);
    input.setText('');
    input.addToPage(page,{x,y,width,height:19,backgroundColor:bg,borderColor:line,borderWidth:.6,textColor:ink,font:regular});
    input.setFontSize(10);
  };

  page=pdf.addPage([595,842]);
  page.drawRectangle({x:0,y:0,width:595,height:842,color:bg});
  header('End-of-service statement','Your estimated final settlement, employee details and declarations.');
  card(36,600,523,66,mint);
  text('TOTAL NET TO BE TRANSFERRED',52,645,8,bold,deep);
  const total=money(statement.netPayable);
  text(total,52,613,fit(total,26,491),bold,deep);
  text('Service: '+statement.startVal+' to '+statement.endVal,40,583,9,regular,muted);
  right(`${statement.y}y  ${statement.m}m  ${statement.d}d`,555,583,9,regular,muted);

  card(36,407,523,161);
  heading('01','Employee & bank information',548);
  field('Employee name','name',48,502,238);
  field('Job title','jobTitle',308,502,239);
  field('Department','department',48,464,154);
  field('Nationality','nationality',218,464,130);
  field('Employment ending reason','eosType',364,464,183);
  field('Bank name','bankName',48,421,238);
  field('IBAN','ibanNumber',308,421,239);

  card(36,314,523,82);
  heading('02','Salary breakdown',376);
  right(money(statement.totalSalary),547,376,fit(money(statement.totalSalary),12,225),bold,deep);
  [['Basic salary',statement.basicSalary],['Housing allowance',statement.housingAllowance],['Transportation allowance',statement.transportationAllowance]].forEach(([label,value],index)=>{
    const x=48+index*170;
    text(label,x,349,8,regular,muted);
    const amount=money(value);
    text(amount,x,330,fit(amount,11,153),bold,deep);
  });

  card(36,103,523,199);
  heading('03','Settlement breakdown',282);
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
  rows.forEach(([label,value],index)=>{
    const y=257-index*19;
    text(label,48,y,9,regular,muted);
    right(value,547,y,fit(value,10,220),bold,ink);
    if(index<7) page.drawLine({start:{x:48,y:y-6},end:{x:547,y:y-6},thickness:.4,color:line});
  });
  text('Estimate only. Confirm the final settlement with HR or HRSD.',40,87,8,bold,deep);
  text('Article 84 shows the reference benefit before the employment-ending rule.',40,74,7.5,regular,muted);
  text('Net transfer includes the calculated benefit, salary, other pay and deductions.',40,62,7.5,regular,muted);
  footer(1);

  for(const [index,encoded] of HALA_LEGAL_PAGES.entries()){
    page=pdf.addPage([595,842]);
    const image=await pdf.embedPng(decodeFromBase64(encoded));
    page.drawImage(image,{x:0,y:0,width:595,height:842});
    header(index===0?'Declarations & undertakings':'Exit clearance & acknowledgement',
      index===0?'Settlement acknowledgement, confidentiality and cybersecurity.':'Data clearance, sponsorship note and employee signature.');
    footer(index+2);
  }
  form.updateFieldAppearances(regular);
  return pdf.save();
}
