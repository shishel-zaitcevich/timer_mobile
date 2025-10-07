export function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [
    hours > 0 ? `${hours}ч` : '',
    minutes > 0 ? `${minutes}м` : '',
    `${seconds}с`,
  ]
    .filter(Boolean)
    .join(' ');
}
