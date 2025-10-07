import { pluralize } from './pluralize';

export function formatIntervalWithPastTense(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ${pluralize(hours, 'час', 'часа', 'часов')}`);
  }
  if (mins > 0) {
    parts.push(`${mins} ${pluralize(mins, 'минута', 'минуты', 'минут')}`);
  }

  return `прошло ${parts.join(' ')}`;
}
