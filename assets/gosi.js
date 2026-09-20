'use strict';

// Shared by the browser calculator and Node payroll/unit-test callers.
(function(root){
  function decimal(value, name, maximum){
    if(typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > maximum){
      throw new RangeError(`${name} must be a finite number between 0 and ${maximum}.`);
    }
    // Parse decimal notation into an exact ratio, including scientific notation.
    // Do not round salary components or the daily contribution before proration.
    const [coefficient, exponent = '0'] = String(value).split('e');
    const [whole, fraction = ''] = coefficient.split('.');
    const scale = fraction.length - Number(exponent);
    const digits = BigInt(whole + fraction);
    return scale >= 0
      ? {n:digits, d:10n ** BigInt(scale)}
      : {n:digits * 10n ** BigInt(-scale), d:1n};
  }

  function calculateGosiContribution({basic_salary, housing_allowance, days_in_month, days_worked, gosi_percentage}){
    const basic = decimal(basic_salary, 'basic_salary', 1e9);
    const housing = decimal(housing_allowance, 'housing_allowance', 1e9);
    const percentage = decimal(gosi_percentage, 'gosi_percentage', 100);
    if(!Number.isInteger(days_in_month) || days_in_month < 28 || days_in_month > 31){
      throw new RangeError('days_in_month must be a calendar month length (28–31).');
    }
    const worked = decimal(days_worked, 'days_worked', days_in_month);
    const base = {n:basic.n * housing.d + housing.n * basic.d, d:basic.d * housing.d};
    const capped = base.n >= 45000n * base.d;
    const monthly = capped
      ? {n:438750n, d:100n}
      : {n:base.n * percentage.n, d:base.d * percentage.d * 100n};
    const numerator = monthly.n * worked.n;
    const denominator = monthly.d * worked.d * BigInt(days_in_month);
    // ROUND_HALF_UP for nonnegative monetary amounts, once at the final cent.
    const cents = (2n * numerator * 100n + denominator) / (2n * denominator);
    return Number(cents) / 100;
  }

  const api = Object.freeze({calculateGosiContribution});
  if(typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Gosi = api;
})(globalThis);
