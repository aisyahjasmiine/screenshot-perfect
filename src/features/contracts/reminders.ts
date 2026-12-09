export type ReminderInput = { name: string; startDate: string; introductoryDays: number; recurringPrice: number; noticeDays: number; reminderDays: number; billingDays?: number; today?: string };
function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Choose a valid start date.');
  const date = new Date(`${value}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error('Choose a valid start date.');
  return date;
}
function addDays(date: Date, days: number) { const next = new Date(date); next.setUTCDate(next.getUTCDate() + days); return next; }
export function calculateReminders(input: ReminderInput) {
  const values = [input.introductoryDays, input.noticeDays, input.reminderDays];
  if (values.some(n => !Number.isInteger(n) || n < 0) || ![1, 3, 7].includes(input.reminderDays) || !Number.isFinite(input.recurringPrice) || input.recurringPrice < 0) throw new Error('Enter valid durations and a non-negative price.');
  let renewal = addDays(parseDate(input.startDate), input.introductoryDays);
  if (input.billingDays !== undefined) {
    if (!Number.isInteger(input.billingDays) || input.billingDays < 1) throw new Error('Enter a valid billing period.');
    const today = parseDate(input.today ?? new Date().toISOString().slice(0, 10));
    if (renewal < today) {
      const passedDays = (today.getTime() - renewal.getTime()) / 86400000;
      renewal = addDays(renewal, Math.ceil(passedDays / input.billingDays) * input.billingDays);
    }
  }
  const deadline = addDays(renewal, -input.noticeDays);
  const reminder = addDays(deadline, -input.reminderDays);
  return { renewal: renewal.toISOString().slice(0, 10), deadline: deadline.toISOString().slice(0, 10), reminder: reminder.toISOString().slice(0, 10) };
}
export function calendarUrl(input: ReminderInput, dates: ReturnType<typeof calculateReminders>) {
  const date = dates.reminder.replaceAll('-', '');
  const nextDate = addDays(parseDate(dates.reminder), 1).toISOString().slice(0, 10).replaceAll('-', '');
  const details = `Subscription: ${input.name}\nExpected payment: £${input.recurringPrice.toFixed(2)}\nRenewal date: ${dates.renewal}\nCancellation deadline: ${dates.deadline}\n${input.noticeDays === 0 ? 'No fixed advance notice period. Cancellation must be successfully processed before renewal. Request cancellation early and retain confirmation.' : `Give at least ${input.noticeDays} days’ cancellation notice before renewal. Confirm cancellation with the provider and retain confirmation.`}\nCreated with TermWise. Informational guidance, not legal advice.`;
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: `${input.name}: check renewal (£${input.recurringPrice.toFixed(2)})`, dates: `${date}/${nextDate}`, details })}`;
}
