const {test} = require('node:test');
const assert = require('node:assert/strict');
const {calculateGosiContribution} = require('../assets/gosi.js');
const calculate = (overrides = {}) => calculateGosiContribution({
  basic_salary:36000, housing_allowance:9000,
  days_in_month:30, days_worked:30, gosi_percentage:9,
  ...overrides
});

test('exact 45,000 threshold applies fixed 4,387.50 cap instead of selected percentage', () => {
  assert.equal(calculate(),4387.50);
  assert.equal(calculate({gosi_percentage:0}),4387.50);
});
test('above threshold and full month applies cap for every calendar month length', () => {
  for(const days of [28,29,30,31]){
    assert.equal(calculate({basic_salary:50000, days_in_month:days, days_worked:days}),4387.50);
  }
});
test('above threshold prorates partial month before rounding final amount', () => {
  assert.equal(calculate({basic_salary:50000,days_worked:15}),2193.75);
  assert.equal(calculate({basic_salary:50000,days_in_month:31,days_worked:15}),2122.98);
  assert.equal(calculate({basic_salary:50000,days_in_month:29,days_worked:1}),151.29);
  assert.equal(calculate({basic_salary:50000,days_in_month:28,days_worked:14}),2193.75);
});
test('under threshold uses actual salary and configured percentage', () => {
  assert.equal(calculate({basic_salary:30000,housing_allowance:7500}),3375);
  assert.equal(calculate({basic_salary:30000,housing_allowance:7500,days_worked:15}),1687.50);
  assert.equal(calculate({basic_salary:35999.99}),4050);
  assert.equal(calculate({basic_salary:30000,housing_allowance:7500,gosi_percentage:9.75}),3656.25);
});
test('ROUND_HALF_UP handles decimal ties without binary floating-point errors', () => {
  assert.equal(calculate({basic_salary:10.05,housing_allowance:0,gosi_percentage:10}),1.01);
  assert.equal(calculate({basic_salary:10.04,housing_allowance:0,gosi_percentage:10}),1.00);
  assert.equal(calculate({days_worked:0.1}),14.63); // 14.625 -> 14.63
});
test('zero payable days, zero salary, zero uncapped percentage, and fractional days', () => {
  assert.equal(calculate({days_worked:0}),0);
  assert.equal(calculate({basic_salary:0,housing_allowance:0}),0);
  assert.equal(calculate({basic_salary:1000,housing_allowance:0,gosi_percentage:0}),0);
  assert.equal(calculate({days_worked:15.5}),2266.88);
});
test('invalid salaries, month lengths, payable days and percentages are rejected', () => {
  for(const bad of [
    {basic_salary:-1},{housing_allowance:NaN},{basic_salary:Infinity},
    {basic_salary:'36000'},{basic_salary:1e10},{days_in_month:0},
    {days_in_month:27},{days_in_month:32},{days_in_month:30.5},
    {days_worked:-1},{days_worked:31},{days_worked:NaN},
    {gosi_percentage:-1},{gosi_percentage:101},{gosi_percentage:Infinity}
  ]) assert.throws(()=>calculate(bad),RangeError);
});
