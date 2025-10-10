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

  // Определяем склонение слова "прошло/прошла"
  // "прошло" - для среднего рода (часов, минут во множественном числе или смешанное)
  // "прошла" - для женского рода (одна минута)

  let verb = 'прошло';

  // Если только минуты и это 1 минута
  if (hours === 0 && mins === 1) {
    verb = 'прошла';
  }
  // Если только часы и это 1 час
  else if (mins === 0 && hours === 1) {
    verb = 'прошёл';
  }

  return `${verb} ${parts.join(' ')}`;
}
