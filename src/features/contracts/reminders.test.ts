import { describe, expect, it } from 'vitest';
import { calculateReminders, calendarUrl, type ReminderInput } from './reminders';
import { campusContract, campusSummary, demoClauses } from './demo';

const campus: ReminderInput = { name: 'CampusPlus', startDate: '2026-12-09', introductoryDays: 30, recurringPrice: 9.99, noticeDays: 0, reminderDays: 3, billingDays: 30, today: '2026-12-09' };
describe('CampusPlus contractual rules', () => {
  it('starts at £2.99', () => { expect(campusSummary.introductoryPrice).toBe(2.99); });
  it('renews at £9.99', () => { expect(campusSummary.recurringPrice).toBe(9.99); });
  it('has a 30-day introductory period', () => { expect(campusSummary.introductoryDays).toBe(30); });
  it('bills every 30 days rather than monthly', () => {
    expect(campusSummary.billingDays).toBe(30);
    expect(calculateReminders({ ...campus, startDate: '2026-01-31', today: '2026-01-31' }).renewal).toBe('2026-03-02');
  });
  it('charges £5 for each failed payment', () => { expect(campusSummary.failedPaymentFee).toBe(5); });
  it('has no fixed advance notice period', () => {
    expect(campusSummary.noticeDays).toBe(0);
    expect(calculateReminders(campus).deadline).toBe('2027-01-08');
  });
  it('only quotes wording present in the illustrative source contract', () => {
    for (const concern of demoClauses) expect(campusContract.includes(concern.wording)).toBe(true);
  });
});
describe('Subscription dates', () => {
  it('calculates the renewal after the introductory period', () => { expect(calculateReminders(campus).renewal).toBe('2027-01-08'); });
  it('subtracts the required cancellation notice', () => { expect(calculateReminders({ ...campus, noticeDays: 7 }).deadline).toBe('2027-01-01'); });
  it.each([1, 3, 7])('supports a %i-day reminder', days => {
    const expected: Record<number, string> = { 1: '2027-01-07', 3: '2027-01-05', 7: '2027-01-01' };
    expect(calculateReminders({ ...campus, reminderDays: days }).reminder).toBe(expected[days]);
  });
  it('rejects unsupported reminder intervals', () => { expect(() => calculateReminders({ ...campus, reminderDays: 2 })).toThrow(); });
  it('rolls an old CampusPlus subscription forward in exactly 30-day steps', () => {
    expect(calculateReminders({ ...campus, startDate: '2026-10-01', today: '2026-12-09' }).renewal).toBe('2026-12-30');
  });
  it('keeps a renewal due today', () => { expect(calculateReminders({ ...campus, today: '2027-01-08' }).renewal).toBe('2027-01-08'); });
  it('rejects impossible dates rather than normalising them', () => { expect(() => calculateReminders({ ...campus, startDate: '2026-02-30' })).toThrow(); });
  it('rejects negative notice periods', () => { expect(() => calculateReminders({ ...campus, noticeDays: -1 })).toThrow(); });
  it('rejects negative prices', () => { expect(() => calculateReminders({ ...campus, recurringPrice: -1 })).toThrow(); });
});
describe('Google Calendar', () => {
  it('creates an all-day event on the reminder date', () => {
    const url = new URL(calendarUrl(campus, calculateReminders(campus)));
    expect(url.origin).toBe('https://calendar.google.com');
    expect(url.searchParams.get('action')).toBe('TEMPLATE');
    expect(url.searchParams.get('dates')).toBe('20270105/20270106');
  });
  it('includes the subscription, amount, renewal, and cancellation instructions', () => {
    const url = new URL(calendarUrl(campus, calculateReminders(campus)));
    expect(url.searchParams.get('text')).toBe('CampusPlus: check renewal (£9.99)');
    const details = url.searchParams.get('details');
    expect(details).toContain('Renewal date: 2027-01-08');
    expect(details).toContain('Cancellation must be successfully processed before renewal.');
  });
});