
const CHECK_ICON = '<path d="M5 12.5l4.5 4.5L19 7"/>';
const ALERT_ICON = '<path d="M12 8v5"/><circle cx="12" cy="16.2" r="0.9" fill="currentColor" stroke="none"/><path d="M10.6 3.9 2.9 18a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.4 3.9a2 2 0 0 0-3.4 0z"/>';

const STRINGS = {
  en: {
    eyebrowOpposite: 'مكافأة نهاية الخدمة',
    eyebrowDir: 'rtl',
    toggleLabel: 'العربية',
    mainTitle: "End-of-service benefit calculator",
    subTitle: "Estimate what's owed under the Saudi Labor Law when employment ends — for termination, contract expiry, or resignation.",
    basisText: "Based on Articles 84, 85 and 87 (accrual formula, resignation entitlement, and pro-rata service). This is an estimate for guidance, not a legal or HRSD-certified figure.",
    serviceDetailsHeading: "Service details",
    wageLabel: "Total salary (SAR)",
    wagePlaceholder: "e.g. 8000",
    wageHint: "Used for EOSB, vacation balance, and final-month salary calculations.",
    salaryBreakdownHeading: "Total salary breakdown",
    basicSalaryLabel: "Basic salary (Total salary ÷ 1.35)",
    housingAllowanceLabel: "Housing allowance (Basic salary × 0.25)",
    transportationAllowanceLabel: "Transportation allowance (Basic salary × 0.10)",
    gosiSalaryHeading: "GOSI salary",
    gosiSalaryLabel: "GOSI salary (Basic salary + Housing allowance)",
    gosiSalaryHint: "GOSI salary is calculated from Basic salary + Housing allowance.",
    gosiPercentageLabel: "GOSI deduction percentage (%)",
    gosiPercentagePlaceholder: "e.g. 9",
    gosiDeductionResultLabel: "GOSI deduction",
    gosiDeductionHint: "At a GOSI salary of SAR 45,000 or more, the monthly deduction is SAR 4,387.50 regardless of percentage. Otherwise, salary × percentage applies. Prorated by payable days in the month and rounded to two decimals.",
    vacationBalanceLabel: "Vacation balance (days)",
    vacationBalancePlaceholder: "e.g. 15",
    vacationBalanceHint: "Calculated as monthly wage ÷ 30 × unused vacation days.",
    otherDeductionsLabel: "Other deductions (SAR)",
    otherDeductionsPlaceholder: "e.g. 500",
    additionalIncomeLabel: "Additional income / compensation (SAR)",
    additionalIncomePlaceholder: "e.g. 1000",
    startDateLabel: "Employment start date",
    endDateLabel: "Last working day",
    enterBothDates: "Enter both dates above to see the employment period.",
    datesOrderError: "Last working day must be after the start date.",
    yearsWord: "years",
    monthsWord: "months",
    daysWord: "days",
    reasonLabel: "How did employment end?",
    optEmployerTermination: "Terminated by employer (not for cause)",
    optContractEnd: "Fixed-term contract ended / not renewed",
    optResignation: "Employee resigned",
    optTerminationCause: "Dismissed for cause (Article 80)",
    optSpecialResignation: "Resigned — marriage or childbirth exception",
    calcBtn: "Calculate benefit",
    pdfExportBtn: "Export as PDF",
    errWage: "Enter a salary from 0.01 to 1,000,000,000 SAR, with at most two decimal places.",
    errExtras: "Use nonnegative values with at most two decimals: days up to 36,500, amounts up to 1 billion SAR, and GOSI up to 100%.",
    errDates: "Enter both a start date and a last working day.",
    errOrder: "The last working day must be after the start date.",
    estimatedStatementHeading: "Estimated statement",
    firstFiveLabel: "First 5 years — half a month's wage per year",
    remainingLabel: "Years beyond 5 — one month's wage per year",
    fullLabel: "Full entitlement (Article 84)",
    calculatedRewardLabel: "Calculated reward",
    vacationBalanceResultLabel: "Vacation balance",
    additionalIncomeResultLabel: "Additional income / compensation",
    otherDeductionsResultLabel: "Other deductions",
    lastEntitlementSalaryLabel: "Last entitlement salary",
    lastEntitlementHint: "Total salary ÷ days in the final month × days worked in that month.",
    totalLabel: "Estimated payable amount",
    currencyLabel: "SAR",
    noteEmployer: "Ended by the employer or by contract expiry, so the full entitlement under Article 84 applies regardless of service length.",
    noteCause: "Article 80 removes end-of-service pay only for the specific causes it lists. Check that the dismissal letter actually cites one of them — if not, the full Article 84 amount likely still applies.",
    noteSpecial: "Full entitlement is preserved under the Labor Law's exception for resignation due to marriage or childbirth, within the legally specified window — regardless of service length.",
    noteResignUnder2: "Under 2 completed years of service, resignation carries no end-of-service entitlement (Article 85).",
    noteResign2to5: "Between 2 and 5 completed years, a resigning employee is entitled to one-third of the full amount (Article 85).",
    noteResign5to10: "Between 5 and 10 completed years, a resigning employee is entitled to two-thirds of the full amount (Article 85).",
    noteResign10plus: "At 10 completed years or more, a resigning employee is entitled to the full amount (Article 85).",
    footerIntro: "Read before relying on this figure:",
    li1: "Resignation tiers (under 2 / 2–5 / 5–10 / 10+ years) are based on completed years of service. If your case falls within days of a threshold, confirm the exact date arithmetic separately.",
    li2: "Article 80 lets an employer dismiss without end-of-service pay only for the specific causes it lists. If your dismissal letter doesn't clearly invoke one of those causes, the standard Article 84 entitlement likely still applies.",
    li3: "Separately, Article 93 caps total deductions from final dues (loans, etc.) at 50% of wage — this tool doesn't calculate other deductions.",
    li4: "For a binding figure, confirm through HRSD, Qiwa, or your HR/legal team."
  },
  ar: {
    eyebrowOpposite: 'End-of-Service Benefit',
    eyebrowDir: 'ltr',
    toggleLabel: 'English',
    mainTitle: "حاسبة مكافأة نهاية الخدمة",
    subTitle: "قدّر المستحقات بموجب نظام العمل السعودي عند انتهاء الخدمة — سواء بإنهاء العقد أو انتهاء مدته أو الاستقالة.",
    basisText: "استنادًا إلى المواد 84 و85 و87 من نظام العمل (صيغة الاستحقاق، وحقوق الاستقالة، والاحتساب النسبي للخدمة). هذا تقدير للإرشاد فقط، وليس رقمًا معتمدًا قانونيًا أو من وزارة الموارد البشرية.",
    serviceDetailsHeading: "تفاصيل الخدمة",
    wageLabel: "إجمالي الراتب (ريال سعودي)",
    wagePlaceholder: "مثال: 8000",
    wageHint: "يُستخدم لاحتساب مكافأة نهاية الخدمة ورصيد الإجازات وراتب الشهر الأخير.",
    salaryBreakdownHeading: "تفصيل إجمالي الراتب",
    basicSalaryLabel: "الراتب الأساسي (إجمالي الراتب ÷ 1.35)",
    housingAllowanceLabel: "بدل السكن (الراتب الأساسي × 0.25)",
    transportationAllowanceLabel: "بدل النقل (الراتب الأساسي × 0.10)",
    gosiSalaryHeading: "راتب التأمينات الاجتماعية",
    gosiSalaryLabel: "راتب التأمينات (الراتب الأساسي + بدل السكن)",
    gosiSalaryHint: "يُحتسب راتب التأمينات من الراتب الأساسي + بدل السكن.",
    gosiPercentageLabel: "نسبة خصم التأمينات (%)",
    gosiPercentagePlaceholder: "مثال: 9",
    gosiDeductionResultLabel: "خصم التأمينات",
    gosiDeductionHint: "عندما يبلغ راتب التأمينات 45,000 ريال أو أكثر، يكون الخصم الشهري 4,387.50 ريال بغض النظر عن النسبة. فيما دون ذلك تُطبق النسبة على الراتب. يُحتسب الخصم بحسب أيام الاستحقاق في الشهر ويُقرب إلى منزلتين عشريتين.",
    vacationBalanceLabel: "رصيد الإجازات (بالأيام)",
    vacationBalancePlaceholder: "مثال: 15",
    vacationBalanceHint: "يُحتسب كالتالي: الأجر الشهري ÷ 30 × أيام الإجازة غير المستخدمة.",
    otherDeductionsLabel: "استقطاعات أخرى (ريال سعودي)",
    otherDeductionsPlaceholder: "مثال: 500",
    additionalIncomeLabel: "دخل / تعويض إضافي (ريال سعودي)",
    additionalIncomePlaceholder: "مثال: 1000",
    startDateLabel: "تاريخ بداية العمل",
    endDateLabel: "آخر يوم عمل",
    enterBothDates: "أدخل التاريخين أعلاه لعرض مدة الخدمة.",
    datesOrderError: "يجب أن يكون آخر يوم عمل بعد تاريخ البداية.",
    yearsWord: "سنوات",
    monthsWord: "أشهر",
    daysWord: "أيام",
    reasonLabel: "كيف انتهت الخدمة؟",
    optEmployerTermination: "إنهاء من قبل صاحب العمل (دون سبب تأديبي)",
    optContractEnd: "انتهاء العقد محدد المدة / عدم التجديد",
    optResignation: "استقالة الموظف",
    optTerminationCause: "فصل تأديبي (المادة 80)",
    optSpecialResignation: "استقالة — استثناء الزواج أو الوضع",
    calcBtn: "احسب المكافأة",
    pdfExportBtn: "تصدير كـ PDF",
    errWage: "أدخل راتبًا من 0.01 إلى مليار ريال، بمنزلتين عشريتين كحد أقصى.",
    errExtras: "أدخل قيمًا غير سالبة بمنزلتين عشريتين: حتى 36500 يوم، ومليار ريال، و100٪ للتأمينات.",
    errDates: "أدخل تاريخ البداية وآخر يوم عمل.",
    errOrder: "يجب أن يكون آخر يوم عمل بعد تاريخ البداية.",
    estimatedStatementHeading: "البيان التقديري",
    firstFiveLabel: "أول 5 سنوات — نصف شهر أجر عن كل سنة",
    remainingLabel: "ما زاد على 5 سنوات — شهر كامل عن كل سنة",
    fullLabel: "الاستحقاق الكامل (المادة 84)",
    calculatedRewardLabel: "المكافأة المحتسبة",
    vacationBalanceResultLabel: "رصيد الإجازات",
    additionalIncomeResultLabel: "دخل / تعويض إضافي",
    otherDeductionsResultLabel: "استقطاعات أخرى",
    lastEntitlementSalaryLabel: "راتب الاستحقاق الأخير",
    lastEntitlementHint: "إجمالي الراتب ÷ عدد أيام الشهر الأخير × عدد أيام العمل في ذلك الشهر.",
    totalLabel: "المبلغ التقديري المستحق",
    currencyLabel: "ر.س",
    noteEmployer: "انتهت الخدمة بإنهاء من صاحب العمل أو بانتهاء العقد، لذا ينطبق الاستحقاق الكامل بموجب المادة 84 بغض النظر عن مدة الخدمة.",
    noteCause: "لا تُسقط المادة 80 مكافأة نهاية الخدمة إلا للأسباب المحددة فيها. تأكد من أن خطاب الفصل يستند فعليًا إلى أحد هذه الأسباب — وإلا فقد ينطبق كامل استحقاق المادة 84.",
    noteSpecial: "يُحفظ الاستحقاق الكامل بموجب استثناء نظام العمل للاستقالة بسبب الزواج أو الوضع، ضمن المدة المحددة نظامًا — بغض النظر عن مدة الخدمة.",
    noteResignUnder2: "عند أقل من سنتين كاملتين من الخدمة، لا تستحق مكافأة نهاية خدمة عند الاستقالة (المادة 85).",
    noteResign2to5: "بين سنتين و5 سنوات كاملة، يستحق الموظف المستقيل ثلث المكافأة الكاملة (المادة 85).",
    noteResign5to10: "بين 5 و10 سنوات كاملة، يستحق الموظف المستقيل ثلثي المكافأة الكاملة (المادة 85).",
    noteResign10plus: "عند 10 سنوات كاملة فأكثر، يستحق الموظف المستقيل المكافأة الكاملة (المادة 85).",
    footerIntro: "اقرأ قبل الاعتماد على هذا الرقم:",
    li1: "تُحتسب مستويات الاستقالة (أقل من سنتين / 2–5 / 5–10 / 10 فأكثر) بناءً على سنوات الخدمة الكاملة. إذا كانت حالتك قريبة جدًا من إحدى العتبات، تحقق من حساب التاريخ بدقة بشكل منفصل.",
    li2: "لا تُجيز المادة 80 لصاحب العمل الفصل دون مكافأة إلا للأسباب المحددة فيها. إذا لم يذكر خطاب الفصل صراحةً أحد هذه الأسباب، فقد ينطبق استحقاق المادة 84 المعتاد.",
    li3: "بشكل منفصل، تحدد المادة 93 سقف إجمالي الاستقطاعات من المستحقات النهائية (كالقروض) بنسبة 50% من الأجر — لا تحتسب هذه الأداة استقطاعات أخرى.",
    li4: "للحصول على رقم نهائي معتمد، تأكد عبر منصة قوى أو وزارة الموارد البشرية والتنمية الاجتماعية أو فريق الموارد البشرية أو القانوني لديك."
  }
};

let currentLang = 'en';
let calculationRevision = 0;
let lastCalculation = null;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// Values are bounded to keep all intermediate financial calculations finite.
function readNumber(id, max, required = false){
  const input = document.getElementById(id);
  const raw = input.value.trim();
  if(input.validity.badInput || (!raw && required)) return NaN;
  if(!raw) return 0;
  if(!/^\d+(?:\.\d{1,2})?$/.test(raw)) return NaN;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 && value <= max ? value : NaN;
}
function readDate(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '1900-01-01' || value > '2199-12-31') return null;
  const date = new Date(value + 'T00:00:00');
  const parts = value.split('-').map(Number);
  return date.getFullYear() === parts[0] && date.getMonth() + 1 === parts[1] && date.getDate() === parts[2] ? date : null;
}
function invalidateCalculation(){
  calculationRevision++;
  lastCalculation = null;
  const empty = document.getElementById('emptyState');
  if(empty) empty.hidden = false;
  document.getElementById('result').classList.remove('show');
  document.getElementById('result').style.display = 'none';
  document.getElementById('pdfExportBtn').style.display = 'none';
}

function diffYMD(start, end){
  const inclusiveEnd = new Date(end);
  inclusiveEnd.setDate(inclusiveEnd.getDate() + 1);
  let y = inclusiveEnd.getFullYear() - start.getFullYear();
  let m = inclusiveEnd.getMonth() - start.getMonth();
  let d = inclusiveEnd.getDate() - start.getDate();
  if(d < 0){
    m -= 1;
    const prevMonthDays = new Date(inclusiveEnd.getFullYear(), inclusiveEnd.getMonth(), 0).getDate();
    d += prevMonthDays;
  }
  if(m < 0){ y -= 1; m += 12; }
  return {y, m, d};
}

function fmtSAR(n){
  const s = STRINGS[currentLang];
  const numStr = n.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
  return currentLang === 'ar' ? `${numStr} ${s.currencyLabel}` : `${s.currencyLabel} ${numStr}`;
}

function updateSalaryBreakdown(){
  const totalSalary = readNumber('wage', 1e9) || 0;
  const basicSalary = totalSalary / 1.35;
  const housingAllowance = basicSalary * 0.25;
  document.getElementById('basicSalaryVal').textContent = fmtSAR(basicSalary);
  document.getElementById('housingAllowanceVal').textContent = fmtSAR(housingAllowance);
  document.getElementById('transportationAllowanceVal').textContent = fmtSAR(basicSalary * 0.10);
  document.getElementById('gosiSalaryVal').textContent = fmtSAR(basicSalary + housingAllowance);
}

function animateValue(el, endVal, duration){
  if(reduceMotion){ el.textContent = fmtSAR(endVal); return; }
  const revision = calculationRevision;
  const startTime = performance.now();
  function step(now){
    if(revision !== calculationRevision) return;
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = fmtSAR(endVal * eased);
    if(progress < 1){ requestAnimationFrame(step); }
    else { el.textContent = fmtSAR(endVal); }
  }
  requestAnimationFrame(step);
}

function updateLivePeriod(){
  const s = STRINGS[currentLang];
  const chip = document.getElementById('livePeriod');
  const textEl = document.getElementById('livePeriodText');
  const startVal = document.getElementById('startDate').value;
  const endVal = document.getElementById('endDate').value;
  chip.classList.remove('warn');
  chip.classList.add('muted');
  if(!startVal || !endVal){
    textEl.textContent = s.enterBothDates;
    return;
  }
  const start = readDate(startVal);
  const end = readDate(endVal);
  if(!start || !end || end <= start){
    chip.classList.remove('muted');
    chip.classList.add('warn');
    textEl.textContent = s.datesOrderError;
    return;
  }
  chip.classList.remove('muted');
  const {y, m, d} = diffYMD(start, end);
  textEl.textContent = `${y} ${s.yearsWord}, ${m} ${s.monthsWord}, ${d} ${s.daysWord}.`;
}

function runCalculation(){
  invalidateCalculation();
  const s = STRINGS[currentLang];
  const errorEl = document.getElementById('error');
  const resultEl = document.getElementById('result');
  errorEl.style.display = 'none';
  document.getElementById('pdfExportBtn').style.display = 'none';
  resultEl.classList.remove('show');

  const wage = readNumber('wage', 1e9, true);
  const vacationBalance = readNumber('vacationBalance', 36500);
  const otherDeductions = readNumber('otherDeductions', 1e9);
  const additionalIncome = readNumber('additionalIncome', 1e9);
  const gosiPercentage = readNumber('gosiPercentage', 100);
  const startVal = document.getElementById('startDate').value;
  const endVal = document.getElementById('endDate').value;
  const reason = document.getElementById('reason').value;

  if(!Number.isFinite(wage) || wage <= 0){
    errorEl.textContent = s.errWage;
    errorEl.style.display = 'block';
    return;
  }
  if(![vacationBalance, otherDeductions, additionalIncome, gosiPercentage].every(Number.isFinite)){
    errorEl.textContent = s.errExtras;
    errorEl.style.display = 'block';
    return;
  }
  if(!['employer_termination','contract_end','resignation','termination_cause','special_resignation'].includes(reason)){
    errorEl.textContent = s.reasonLabel;
    errorEl.style.display = 'block';
    return;
  }
  if(!startVal || !endVal){
    errorEl.textContent = s.errDates;
    errorEl.style.display = 'block';
    return;
  }
  const start = readDate(startVal);
  const end = readDate(endVal);
  if(!start || !end || end <= start){
    errorEl.textContent = s.errOrder;
    errorEl.style.display = 'block';
    return;
  }

  const {y, m, d} = diffYMD(start, end);
  const decimalYears = y + (m/12) + (d/365);
  const completedYears = y;

  const firstFive = Math.min(decimalYears, 5);
  const remaining = Math.max(decimalYears - 5, 0);
  const firstFiveAmount = wage * 0.5 * firstFive;
  const remainingAmount = wage * 1 * remaining;
  const fullEOSB = firstFiveAmount + remainingAmount;

  let factor = 1;
  let note = '';
  let noteIsZero = false;

  if(reason === 'employer_termination' || reason === 'contract_end'){
    factor = 1; note = s.noteEmployer;
  } else if(reason === 'termination_cause'){
    factor = 0; noteIsZero = true; note = s.noteCause;
  } else if(reason === 'special_resignation'){
    factor = 1; note = s.noteSpecial;
  } else if(reason === 'resignation'){
    if(completedYears < 2){ factor = 0; noteIsZero = true; note = s.noteResignUnder2; }
    else if(completedYears < 5){ factor = 1/3; note = s.noteResign2to5; }
    else if(completedYears < 10){ factor = 2/3; note = s.noteResign5to10; }
    else { factor = 1; note = s.noteResign10plus; }
  }

  const finalAmount = fullEOSB * factor;
  const vacationBalanceAmount = (wage / 30) * vacationBalance;
  const daysInFinalMonth = new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate();
  const workedDaysInFinalMonth = start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()
    ? end.getDate() - start.getDate() + 1
    : end.getDate();
  const lastEntitlementSalary = (wage / daysInFinalMonth) * workedDaysInFinalMonth;
  const basicSalary = wage / 1.35;
  const housingAllowance = basicSalary * 0.25;
  const gosiDeduction = Gosi.calculateGosiContribution({
    basic_salary:basicSalary,
    housing_allowance:housingAllowance,
    days_in_month:daysInFinalMonth,
    days_worked:workedDaysInFinalMonth,
    gosi_percentage:gosiPercentage
  });
  const netPayable = finalAmount + vacationBalanceAmount + additionalIncome + lastEntitlementSalary - otherDeductions - gosiDeduction;

  document.getElementById('durationText').textContent = `${y} ${s.yearsWord}, ${m} ${s.monthsWord}, ${d} ${s.daysWord}`;
  document.getElementById('firstFiveVal').textContent = fmtSAR(firstFiveAmount);
  document.getElementById('remainingVal').textContent = fmtSAR(remainingAmount);
  document.getElementById('fullVal').textContent = fmtSAR(fullEOSB);
  document.getElementById('calculatedRewardVal').textContent = fmtSAR(finalAmount);
  document.getElementById('vacationBalanceVal').textContent = fmtSAR(vacationBalanceAmount);
  document.getElementById('additionalIncomeVal').textContent = fmtSAR(additionalIncome);
  document.getElementById('otherDeductionsVal').textContent = `- ${fmtSAR(otherDeductions)}`;
  document.getElementById('lastEntitlementSalaryVal').textContent = fmtSAR(lastEntitlementSalary);
  document.getElementById('gosiDeductionVal').textContent = `- ${fmtSAR(gosiDeduction)}`;

  const factorNoteEl = document.getElementById('factorNote');
  const factorIconEl = document.getElementById('factorIcon');
  document.getElementById('factorNoteText').textContent = note;
  factorNoteEl.classList.toggle('zero', noteIsZero);
  factorIconEl.innerHTML = noteIsZero ? ALERT_ICON : CHECK_ICON;

  document.getElementById('emptyState').hidden = true;
  lastCalculation = {netPayable};
  const revision = calculationRevision;
  resultEl.style.display = 'block';
  document.getElementById('pdfExportBtn').style.display = 'block';
  requestAnimationFrame(() => {
    if(revision !== calculationRevision) return;
    resultEl.classList.add('show');
    animateValue(document.getElementById('totalVal'), netPayable, 700);
  });
}

function setLanguage(lang){
  if(!Object.hasOwn(STRINGS, lang)) return;
  currentLang = lang;
  const s = STRINGS[lang];
  updateInterfaceLanguage();
  document.title = s.mainTitle;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-ar', lang === 'ar');

  const eyebrowEl = document.getElementById('eyebrow');
  eyebrowEl.dir = s.eyebrowDir;
  document.getElementById('eyebrowText').textContent = s.eyebrowOpposite;

  document.getElementById('langToggle').textContent = s.toggleLabel;
  document.getElementById('mainTitle').textContent = s.mainTitle;
  document.getElementById('subTitle').textContent = s.subTitle;
  document.getElementById('basisText').textContent = s.basisText;
  document.getElementById('serviceDetailsHeading').textContent = s.serviceDetailsHeading;
  document.getElementById('wage').placeholder = s.wagePlaceholder;
  document.getElementById('wageHint').textContent = s.wageHint;
  document.getElementById('salaryBreakdownHeading').textContent = s.salaryBreakdownHeading;
  document.getElementById('basicSalaryLabel').textContent = s.basicSalaryLabel;
  document.getElementById('housingAllowanceLabel').textContent = s.housingAllowanceLabel;
  document.getElementById('transportationAllowanceLabel').textContent = s.transportationAllowanceLabel;
  document.getElementById('vacationBalanceLabel').textContent = s.vacationBalanceLabel;
  document.getElementById('vacationBalance').placeholder = s.vacationBalancePlaceholder;
  document.getElementById('vacationBalanceHint').textContent = s.vacationBalanceHint;
  document.getElementById('otherDeductionsLabel').textContent = s.otherDeductionsLabel;
  document.getElementById('otherDeductions').placeholder = s.otherDeductionsPlaceholder;
  document.getElementById('additionalIncomeLabel').textContent = s.additionalIncomeLabel;
  document.getElementById('additionalIncome').placeholder = s.additionalIncomePlaceholder;
  document.getElementById('reasonLabelText').textContent = s.reasonLabel;
  document.getElementById('optEmployerTermination').textContent = s.optEmployerTermination;
  document.getElementById('optContractEnd').textContent = s.optContractEnd;
  document.getElementById('optResignation').textContent = s.optResignation;
  document.getElementById('optTerminationCause').textContent = s.optTerminationCause;
  document.getElementById('optSpecialResignation').textContent = s.optSpecialResignation;
  document.getElementById('calcBtn').textContent = s.calcBtn;
  document.getElementById('pdfExportBtn').textContent = s.pdfExportBtn;
  document.getElementById('estimatedStatementHeading').textContent = s.estimatedStatementHeading;
  document.getElementById('firstFiveLabel').textContent = s.firstFiveLabel;
  document.getElementById('remainingLabel').textContent = s.remainingLabel;
  document.getElementById('fullLabel').textContent = s.fullLabel;
  document.getElementById('calculatedRewardLabel').textContent = s.calculatedRewardLabel;
  document.getElementById('vacationBalanceResultLabel').textContent = s.vacationBalanceResultLabel;
  document.getElementById('additionalIncomeResultLabel').textContent = s.additionalIncomeResultLabel;
  document.getElementById('otherDeductionsResultLabel').textContent = s.otherDeductionsResultLabel;
  document.getElementById('lastEntitlementSalaryLabel').textContent = s.lastEntitlementSalaryLabel;
  document.getElementById('lastEntitlementHint').textContent = s.lastEntitlementHint;
  document.getElementById('gosiSalaryHeading').textContent = s.gosiSalaryHeading;
  document.getElementById('gosiSalaryLabel').textContent = s.gosiSalaryLabel;
  document.getElementById('gosiSalaryHint').textContent = s.gosiSalaryHint;
  document.getElementById('gosiPercentageLabel').textContent = s.gosiPercentageLabel;
  document.getElementById('gosiPercentage').placeholder = s.gosiPercentagePlaceholder;
  document.getElementById('gosiDeductionResultLabel').textContent = s.gosiDeductionResultLabel;
  document.getElementById('gosiDeductionHint').textContent = s.gosiDeductionHint;
  document.getElementById('totalLabel').textContent = s.totalLabel;
  document.getElementById('footerIntro').textContent = s.footerIntro;
  document.getElementById('li1').textContent = s.li1;
  document.getElementById('li2').textContent = s.li2;
  document.getElementById('li3').textContent = s.li3;
  document.getElementById('li4').textContent = s.li4;

  document.getElementById('startDateLabelText').textContent = s.startDateLabel;
  document.getElementById('endDateLabelText').textContent = s.endDateLabel;
  document.getElementById('wageLabel').textContent = s.wageLabel;

  document.getElementById('error').style.display = 'none';
  updateSalaryBreakdown();
  updateLivePeriod();

  if(document.getElementById('result').classList.contains('show')){
    runCalculation();
  }
}

document.querySelectorAll('input, select').forEach(input => {
  input.addEventListener('input', invalidateCalculation);
  input.addEventListener('change', invalidateCalculation);
});

document.getElementById('wage').addEventListener('input', updateSalaryBreakdown);
document.getElementById('gosiPercentage').addEventListener('input', updateSalaryBreakdown);
document.getElementById('startDate').addEventListener('input', updateLivePeriod);
document.getElementById('endDate').addEventListener('input', updateLivePeriod);
document.getElementById('serviceForm').addEventListener('submit', event => {
  event.preventDefault();
  runCalculation();
  if(lastCalculation){
    const result = document.getElementById('result');
    result.focus({preventScroll:true});
    if(window.matchMedia('(max-width: 860px)').matches) result.scrollIntoView({behavior:reduceMotion?'instant':'smooth', block:'start'});
  }
});
document.getElementById('langToggle').addEventListener('click', function(){
  setLanguage(currentLang === 'en' ? 'ar' : 'en');
});
document.getElementById('pdfExportBtn').addEventListener('click', exportPDF);

async function exportPDF(){
  if(!lastCalculation) return;
  const exportTotal = lastCalculation.netPayable;
  const button = document.getElementById('pdfExportBtn');
  button.disabled = true;
  try {
  if(!window.PDFLib) throw new Error('PDF library unavailable');
  const { PDFDocument, rgb } = PDFLib;
  
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([595, 842]);
  const { width, height } = page.getSize();
  const margin = 45;
  const fieldHeight = 18;
  const lineHeight = 22;
  let yPos = height - 60;

  const tealColor = [15, 140, 140];
  const goldColor = [199, 154, 46];
  const textColor = [51, 51, 51];
  const lightGray = [242, 242, 242];
  const borderColor = [220, 220, 220];
  
  const boldFont = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
  const form = pdfDoc.getForm();

  // Header with logo area
  page.drawRectangle({
    x: 0,
    y: height - 50,
    width: width,
    height: 50,
    color: rgb(1, 1, 1),
    borderColor: rgb(borderColor[0] / 255, borderColor[1] / 255, borderColor[2] / 255),
    borderWidth: 1
  });

  page.drawText('EOS Benefit Statement', {
    x: margin,
    y: height - 32,
    size: 18,
    color: rgb(tealColor[0] / 255, tealColor[1] / 255, tealColor[2] / 255),
    font: boldFont
  });

  page.drawText('End-of-Service Benefit Clearance', {
    x: margin,
    y: height - 40,
    size: 9,
    color: rgb(goldColor[0] / 255, goldColor[1] / 255, goldColor[2] / 255),
    font: regularFont
  });

  const drawSectionHeader = (text) => {
    yPos -= 12;
    page.drawText(text, {
      x: margin,
      y: yPos,
      size: 12,
      color: rgb(tealColor[0] / 255, tealColor[1] / 255, tealColor[2] / 255),
      font: boldFont
    });
    yPos -= lineHeight - 5;
  };

  const addTextField = (label, fieldName) => {
    if(yPos < 80) { page = pdfDoc.addPage([595, 842]); yPos = height - 40; }
    
    const labelY = yPos + 3;
    page.drawText(label, {
      x: margin,
      y: labelY,
      size: 10,
      color: rgb(textColor[0] / 255, textColor[1] / 255, textColor[2] / 255),
      font: boldFont
    });

    const fieldX = margin + 140;
    const fieldWidth = width - fieldX - margin;
    const fieldY = yPos - 10;

    page.drawRectangle({
      x: fieldX,
      y: fieldY,
      width: fieldWidth,
      height: fieldHeight,
      borderColor: rgb(borderColor[0] / 255, borderColor[1] / 255, borderColor[2] / 255),
      borderWidth: 0.5,
      color: rgb(lightGray[0] / 255, lightGray[1] / 255, lightGray[2] / 255)
    });

    const textField = form.createTextField(fieldName);
    textField.setText('');
    textField.addToPage(page, {
      x: fieldX + 4,
      y: fieldY + 2,
      width: fieldWidth - 8,
      height: fieldHeight - 4
    });

    yPos -= lineHeight;
  };

  const addDisplayField = (label, value) => {
    if(yPos < 80) { page = pdfDoc.addPage([595, 842]); yPos = height - 40; }
    
    const labelY = yPos + 3;
    page.drawText(label, {
      x: margin,
      y: labelY,
      size: 10,
      color: rgb(textColor[0] / 255, textColor[1] / 255, textColor[2] / 255),
      font: regularFont
    });

    const valueX = margin + 140;
    page.drawText(String(value || '').replace(/ر\.س/g, 'SAR'), {
      x: valueX,
      y: labelY,
      size: 10,
      color: rgb(tealColor[0] / 255, tealColor[1] / 255, tealColor[2] / 255),
      font: boldFont
    });

    yPos -= lineHeight;
  };

  yPos -= 5;
  drawSectionHeader('Employee Information');
  addTextField('Name', 'name');
  addTextField('Job Title', 'jobTitle');
  addTextField('Department', 'department');
  addTextField('Nationality', 'nationality');
  addTextField('EOS Type', 'eosType');

  drawSectionHeader('Bank Information');
  addTextField('Bank Name', 'bankName');
  addTextField('IBAN Number', 'ibanNumber');

  drawSectionHeader('Calculated Benefits');
  const fullVal = document.getElementById('fullVal').textContent;
  const rewardVal = document.getElementById('calculatedRewardVal').textContent;
  const vacationVal = document.getElementById('vacationBalanceVal').textContent;
  const lastSalaryVal = document.getElementById('lastEntitlementSalaryVal').textContent;
  const additionalVal = document.getElementById('additionalIncomeVal').textContent;
  const gosiVal = document.getElementById('gosiDeductionVal').textContent;
  const otherDedVal = document.getElementById('otherDeductionsVal').textContent;
  const totalVal = 'SAR ' + exportTotal.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});

  addDisplayField('Full Entitlement (Article 84)', fullVal);
  addDisplayField('Calculated Reward', rewardVal);
  addDisplayField('Vacation Balance', vacationVal);
  addDisplayField('Last Entitlement Salary', lastSalaryVal);
  addDisplayField('Additional Income', additionalVal);
  addDisplayField('GOSI Deduction', gosiVal);
  addDisplayField('Other Deductions', otherDedVal);

  yPos -= 8;
  page.drawRectangle({
    x: margin,
    y: yPos - 22,
    width: width - 2 * margin,
    height: 22,
    color: rgb(tealColor[0] / 255, tealColor[1] / 255, tealColor[2] / 255)
  });
  page.drawText('TOTAL PAYABLE AMOUNT', {
    x: margin + 10,
    y: yPos - 16,
    size: 11,
    color: rgb(1, 1, 1),
    font: boldFont
  });
  page.drawText(totalVal, {
    x: width - margin - 10 - boldFont.widthOfTextAtSize(totalVal, 11),
    y: yPos - 16,
    size: 11,
    color: rgb(goldColor[0] / 255, goldColor[1] / 255, goldColor[2] / 255),
    font: boldFont
  });

  // Footer with company information
  page.drawRectangle({
    x: 0,
    y: 0,
    width: width,
    height: 70,
    color: rgb(lightGray[0] / 255, lightGray[1] / 255, lightGray[2] / 255),
    borderColor: rgb(borderColor[0] / 255, borderColor[1] / 255, borderColor[2] / 255),
    borderWidth: 0.5
  });

  const today = new Date();
  const dateStr = today.toLocaleDateString();
  
  page.drawText('Generated: ' + dateStr, {
    x: margin,
    y: 50,
    size: 8,
    color: rgb(textColor[0] / 255, textColor[1] / 255, textColor[2] / 255),
    font: regularFont
  });

  page.drawText('This statement is generated as per Saudi Labor Law Articles 84, 85 and 87', {
    x: margin,
    y: 38,
    size: 8,
    color: rgb(textColor[0] / 255, textColor[1] / 255, textColor[2] / 255),
    font: regularFont
  });

  page.drawText('For official verification, contact HR or HRSD. This is an estimate only.', {
    x: margin,
    y: 26,
    size: 8,
    color: rgb(tealColor[0] / 255, tealColor[1] / 255, tealColor[2] / 255),
    font: boldFont
  });

  page.drawText('© ' + today.getFullYear() + ' All rights reserved', {
    x: width - margin - 100,
    y: 50,
    size: 7,
    color: rgb(textColor[0] / 255, textColor[1] / 255, textColor[2] / 255),
    font: regularFont
  });

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'EOS-Benefit-Statement.pdf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch(error){
    const errorEl = document.getElementById('error');
    errorEl.textContent = currentLang === 'ar' ? 'تعذر تصدير الملف. يرجى المحاولة مرة أخرى.' : 'PDF export failed. Please try again.';
    errorEl.style.display = 'block';
  } finally { button.disabled = false; }
}

const UI_STRINGS = {
  en: {
    skipLink: 'Skip to calculator', brandName: 'Service benefits',
    salarySummary: 'View salary breakdown', adjustmentsSummary: 'Additional pay & deductions',
    privacyNote: 'Your numbers stay in this browser. Nothing is uploaded or saved.',
    emptyTitle: 'A clearer view of your final pay.',
    emptyDescription: 'Add your service details to see your benefit, final salary, and deductions in one statement.',
    emptyLine1: 'Service benefit', emptyLine2: 'Salary & additional pay', emptyLine3: 'Deductions',
    estimateNote: 'An estimate for your next conversation with HR.',
    statementFootnote: 'SAR · Saudi riyal', legalSummary: 'Calculation notes & important assumptions',
    footerBrand: 'Service benefits calculator', footerPrivacy: 'Private by design. Calculated on your device.'
  },
  ar: {
    skipLink: 'انتقل إلى الحاسبة', brandName: 'مستحقات الخدمة',
    salarySummary: 'عرض تفصيل الراتب', adjustmentsSummary: 'مستحقات إضافية واستقطاعات',
    privacyNote: 'تبقى بياناتك في هذا المتصفح. لا يتم رفعها أو حفظها.',
    emptyTitle: 'صورة أوضح لمستحقاتك النهائية.',
    emptyDescription: 'أدخل تفاصيل خدمتك لعرض المكافأة والراتب الأخير والاستقطاعات في بيان واحد.',
    emptyLine1: 'مكافأة الخدمة', emptyLine2: 'الراتب والمستحقات الإضافية', emptyLine3: 'الاستقطاعات',
    estimateNote: 'تقدير تستعين به في مناقشتك مع الموارد البشرية.',
    statementFootnote: 'SAR · الريال السعودي', legalSummary: 'ملاحظات الحساب والافتراضات المهمة',
    footerBrand: 'حاسبة مستحقات الخدمة', footerPrivacy: 'خصوصيتك محفوظة. تُجرى الحسابات على جهازك.'
  }
};
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let manualTheme = false;
function updateThemeButton(){
  const dark = document.documentElement.dataset.theme === 'dark';
  const button = document.getElementById('themeToggle');
  button.textContent = currentLang === 'ar' ? 'الوضع الداكن' : 'Dark mode';
  button.setAttribute('aria-pressed', String(dark));
}
function updateInterfaceLanguage(){
  for(const [id,value] of Object.entries(UI_STRINGS[currentLang])) document.getElementById(id).textContent = value;
  document.querySelector('.topbar').setAttribute('aria-label', currentLang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
  document.querySelector('.statement-column').setAttribute('aria-label', currentLang === 'ar' ? 'بيان المستحقات' : 'Benefit statement');
  updateThemeButton();
}
function applyTheme(dark){
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  updateThemeButton();
}
document.getElementById('themeToggle').addEventListener('click', () => {
  manualTheme = true;
  applyTheme(document.documentElement.dataset.theme !== 'dark');
});
systemTheme.addEventListener('change', event => {if(!manualTheme) applyTheme(event.matches);});
applyTheme(systemTheme.matches);
