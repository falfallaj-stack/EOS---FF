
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
    basicSalaryLabel: "Basic salary",
    housingAllowanceLabel: "Housing allowance",
    transportationAllowanceLabel: "Transportation allowance",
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
    reasonHelpLabel: "More information about employment-ending reasons",
    reasonHelpTitle: "Employment-ending reasons",
    reasonHelpItems: [
      "Employee resignation.",
      "Termination of the contract during the probation period under Article 53 of the Labor Law.",
      "Termination by mutual agreement under Article 74 of the Labor Law.",
      "Termination of the employment contract by the employer under Article 80 of the Labor Law.",
      "Expiry of the contract at the end of its term.",
      "The employee reaching retirement age under Article 74 of the Labor Law.",
      "Permanent closure of the establishment under Article 74 of the Labor Law.",
      "Termination of the activity in which the employee works under Article 74 of the Labor Law.",
      "The employee becoming unable to work under Article 79 of the Labor Law.",
      "Termination of the contract without a legitimate reason under Article 77 of the Labor Law.",
      "Death of the employee under Article 79 of the Labor Law.",
      "The employee becoming unable to work due to a work injury under Article 137 of the Labor Law.",
      "Transfer of ownership of a sole proprietorship to a new owner under Article 18 of the Labor Law.",
      "Termination of the contract by a female employee due to childbirth under Article 87 of the Labor Law.",
      "Termination of the contract by a female employee due to marriage under Article 87 of the Labor Law.",
      "Death of the employer under Article 79 of the Labor Law, if the employer’s personal identity was taken into account in the employment contract.",
      "Termination of the contract by the employee under Article 81 of the Labor Law."
],
    optContractEnd: "( Non Renewal ) 74 - 79 - 77 - 87 - 137 - 18 - 81",
    optResignation: "Resignation",
    optTerminationCause: "80 - 53",
    calcBtn: "Calculate benefit",
    pdfExportBtn: "Export as PDF",
    errWage: "Enter a salary from 0.01 to 1,000,000,000 SAR, with at most two decimal places.",
    errVacationBalance: "Vacation balance: enter a number from 0 to 36,500 days. Decimal days are accepted.",
    errOtherDeductions: "Other deductions: enter 0 to 1,000,000,000 SAR, with up to two decimal places.",
    errAdditionalIncome: "Additional income: enter 0 to 1,000,000,000 SAR, with up to two decimal places.",
    errGosiPercentage: "GOSI percentage: enter 0 to 100, with up to two decimal places (for example, 9.75).",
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
    noteEmployer: "The selected Non Renewal group uses the full calculated service benefit.",
    noteCause: "The selected 80 - 53 group uses zero end-of-service benefit. Other settlement items are calculated separately.",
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
    basicSalaryLabel: "الراتب الأساسي",
    housingAllowanceLabel: "بدل السكن",
    transportationAllowanceLabel: "بدل النقل",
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
    reasonHelpLabel: "مزيد من المعلومات عن أسباب انتهاء الخدمة",
    reasonHelpTitle: "أسباب انتهاء الخدمة",
    reasonHelpItems: [
      "استقالة الموظف",
      "فسخ العقد خلال فترة التجربة وفقاً للمادة 53 من نظام العمل",
      "بإتفاق الطرفين وفقاً للمادة 74 من نظام العمل",
      "فسخ عقد العمل من قبل صاحب العمل وفقاً للمادة 80 من نظام العمل",
      "إنتهاء العقد بإنتهاء مدته",
      "بلوغ العامل سن التقاعد وفقاً للمادة 74 من نظام العمل",
      "إغلاق المنشأة نهائياً وفقاً للمادة 74 من نظام العمل",
      "إنهاء النشاط الذي يعمل فيه العامل وفقاً للمادة 74 من نظام العمل",
      "عجز العامل عن العمل وفقاً للمادة 79 من نظام العمل",
      "إنهاء العقد دون سبب مشروع وفقاً للمادة 77 من نظام العمل",
      "وفاة العامل وفقاً للمادة 79 من نظام العمل",
      "عجز العامل عن العمل (الناتج عن إصابة العمل) وفقاً للمادة 137 من نظام العمل",
      "إنتقال ملكية المنشأة (الفردية) إلى مالك جديد وفقاً للمادة 18 من نظام العمل",
      "إنهاء المرأة العاملة العقد بسبب الوضع وفقاً للمادة 87 من نظام العمل",
      "إنهاء المرأة العاملة العقد بسبب الزواج وفقاً للمادة 87 من نظام العمل",
      "وفاة صاحب العمل وفقاً للمادة 79 من نظام العمل إذا كانت شخصيته قد روعيت في عقد العمل",
      "فسخ العقد من قبل العامل وفقاً للمادة 81 من نظام العمل"
],
    optContractEnd: "( عدم التجديد ) 74 - 79 - 77 - 87 - 137 - 18 - 81",
    optResignation: "استقالة",
    optTerminationCause: "80 - 53",
    calcBtn: "احسب المكافأة",
    pdfExportBtn: "تصدير كـ PDF",
    errWage: "أدخل راتبًا من 0.01 إلى مليار ريال، بمنزلتين عشريتين كحد أقصى.",
    errVacationBalance: "رصيد الإجازات: أدخل عددًا من 0 إلى 36,500 يوم. تُقبل كسور الأيام.",
    errOtherDeductions: "الاستقطاعات الأخرى: أدخل مبلغًا من 0 إلى مليار ريال، بمنزلتين عشريتين كحد أقصى.",
    errAdditionalIncome: "الدخل الإضافي: أدخل مبلغًا من 0 إلى مليار ريال، بمنزلتين عشريتين كحد أقصى.",
    errGosiPercentage: "نسبة التأمينات: أدخل نسبة من 0 إلى 100، بمنزلتين عشريتين كحد أقصى (مثل 9.75).",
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
    noteEmployer: "تستخدم مجموعة عدم التجديد المحددة كامل مكافأة نهاية الخدمة المحسوبة.",
    noteCause: "تستخدم مجموعة 80 - 53 المحددة مكافأة نهاية خدمة بقيمة صفر. تُحسب بنود التسوية الأخرى بشكل منفصل.",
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
let validationError = null;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// Values are bounded to keep all intermediate financial calculations finite.
function readNumber(id, max, required = false, decimalPlaces = 2){
  const input = document.getElementById(id);
  const raw = input.value.trim();
  if(input.validity.badInput || (!raw && required)) return NaN;
  if(!raw) return 0;
  if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) return NaN;
  const fraction = (raw.split('.')[1] || '').replace(/0+$/, '');
  if(decimalPlaces !== null && fraction.length > decimalPlaces) return NaN;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 && value <= max ? value : NaN;
}
function clearValidationError(){
  if(validationError){
    const input = document.getElementById(validationError.id);
    input.removeAttribute('aria-invalid');
    const description = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== 'error').join(' ');
    if(description) input.setAttribute('aria-describedby', description);
    else input.removeAttribute('aria-describedby');
  }
  validationError = null;
  const error = document.getElementById('error');
  error.textContent = '';
  error.style.display = 'none';
}
function showValidationError(id, messageKey, focus = true){
  clearValidationError();
  validationError = {id, messageKey};
  const input = document.getElementById(id);
  const error = document.getElementById('error');
  error.textContent = STRINGS[currentLang][messageKey];
  error.style.display = 'block';
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), 'error'].filter(Boolean).join(' '));
  const details = input.closest('details');
  if(details) details.open = true;
  if(focus) input.focus();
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
  clearValidationError();
  const s = STRINGS[currentLang];
  const errorEl = document.getElementById('error');
  const resultEl = document.getElementById('result');
  errorEl.style.display = 'none';
  document.getElementById('pdfExportBtn').style.display = 'none';
  resultEl.classList.remove('show');

  const wage = readNumber('wage', 1e9, true);
  const vacationBalance = readNumber('vacationBalance', 36500, false, null);
  const otherDeductions = readNumber('otherDeductions', 1e9);
  const additionalIncome = readNumber('additionalIncome', 1e9);
  const gosiPercentage = readNumber('gosiPercentage', 100);
  const startVal = document.getElementById('startDate').value;
  const endVal = document.getElementById('endDate').value;
  const reason = document.getElementById('reason').value;

  if(!Number.isFinite(wage) || wage <= 0){
    showValidationError('wage', 'errWage');
    return;
  }
  for(const [id, value, messageKey] of [
    ['vacationBalance', vacationBalance, 'errVacationBalance'],
    ['otherDeductions', otherDeductions, 'errOtherDeductions'],
    ['additionalIncome', additionalIncome, 'errAdditionalIncome'],
    ['gosiPercentage', gosiPercentage, 'errGosiPercentage']
  ]){
    if(!Number.isFinite(value)){
      showValidationError(id, messageKey);
      return;
    }
  }
  if(!['resignation','termination_cause','contract_end'].includes(reason)){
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

  if(reason === 'contract_end'){
    factor = 1; note = s.noteEmployer;
  } else if(reason === 'termination_cause'){
    factor = 0; noteIsZero = true; note = s.noteCause;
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
  lastCalculation = {
    netPayable, fullEOSB, finalAmount, vacationBalance, vacationBalanceAmount,
    lastEntitlementSalary, additionalIncome, gosiDeduction, otherDeductions,
    totalSalary: wage, basicSalary, housingAllowance,
    transportationAllowance: basicSalary * 0.10,
    startVal, endVal, y, m, d
  };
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
  document.getElementById('reasonHelpToggle').setAttribute('aria-label', s.reasonHelpLabel);
  document.getElementById('reasonHelpTitle').textContent = s.reasonHelpTitle;
  document.querySelectorAll('#reasonHelpList li').forEach((item, index) => {
    item.textContent = s.reasonHelpItems[index];
  });
  document.getElementById('optContractEnd').textContent = s.optContractEnd;
  document.getElementById('optResignation').textContent = s.optResignation;
  document.getElementById('optTerminationCause').textContent = s.optTerminationCause;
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

  if(validationError) showValidationError(validationError.id, validationError.messageKey, false);
  else document.getElementById('error').style.display = 'none';
  updateSalaryBreakdown();
  updateLivePeriod();

  if(document.getElementById('result').classList.contains('show')){
    runCalculation();
  }
}

document.querySelectorAll('input, select').forEach(input => {
  input.addEventListener('input', invalidateCalculation);
  input.addEventListener('change', invalidateCalculation);
  for(const event of ['input', 'change']) input.addEventListener(event, () => {
    if(validationError?.id === input.id) clearValidationError();
  });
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
  const snapshot = {...lastCalculation};
  const button = document.getElementById('pdfExportBtn');
  button.disabled = true;
  try {
    const pdfBytes = await createStatementPDF(snapshot);
    const url = URL.createObjectURL(new Blob([pdfBytes], {type:'application/pdf'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'EOS-Benefit-Statement.pdf';
    link.hidden = true;
    document.body.appendChild(link);
    try { link.click(); }
    finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  } catch(error){
    const errorEl = document.getElementById('error');
    errorEl.textContent = currentLang === 'ar' ? 'تعذر تصدير الملف. يرجى المحاولة مرة أخرى.' : 'PDF export failed. Please try again.';
    errorEl.style.display = 'block';
  } finally { button.disabled = false; }
}

const UI_STRINGS = {
  en: {
    skipLink: 'Skip to calculator', brandName: 'Service benefits',
    adjustmentsSummary: 'Additional pay & deductions',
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
    adjustmentsSummary: 'مستحقات إضافية واستقطاعات',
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

// A disclosure works with touch and keyboard and does not submit the form.
document.getElementById('reasonHelpToggle').addEventListener('click', () => {
  const button = document.getElementById('reasonHelpToggle');
  const panel = document.getElementById('reasonHelp');
  panel.hidden = !panel.hidden;
  button.setAttribute('aria-expanded', String(!panel.hidden));
});
document.getElementById('reasonHelp').addEventListener('keydown', event => {
  if(event.key === 'Escape'){
    document.getElementById('reasonHelp').hidden = true;
    const button = document.getElementById('reasonHelpToggle');
    button.setAttribute('aria-expanded', 'false');
    button.focus();
  }
});
