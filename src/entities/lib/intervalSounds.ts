const INTERVAL_SOUNDS: Record<number, any> = {
  1: require('../../../assets/sounds/interval_1.mp3'), // "Прошла 1 минута"
  5: require('../../../assets/sounds/interval_5.mp3'), // "Прошло 5 минут"
  10: require('../../../assets/sounds/interval_10.mp3'), // "Прошло 10 минут"
  15: require('../../../assets/sounds/interval_15.mp3'), // "Прошло 15 минут"
  20: require('../../../assets/sounds/interval_20.mp3'), // "Прошло 20 минут"
  25: require('../../../assets/sounds/interval_25.mp3'), // "Прошло 25 минут"
  30: require('../../../assets/sounds/interval_30.mp3'), // "Прошло 30 минут"
  60: require('../../../assets/sounds/interval_60.mp3'), // "Прошёл 1 час"
};

/**
 * Получить звуковой файл для заданного интервала
 * @param minutes - количество минут
 * @returns путь к MP3 файлу или null, если для интервала нет файла
 */
export function getIntervalSound(minutes: number): any | null {
  return INTERVAL_SOUNDS[minutes] || null;
}

/**
 * Проверить, есть ли предзаписанный звук для интервала
 */
export function hasIntervalSound(minutes: number): boolean {
  return minutes in INTERVAL_SOUNDS;
}

/**
 * Получить список всех доступных интервалов с озвучкой
 */
export function getAvailableIntervals(): number[] {
  return Object.keys(INTERVAL_SOUNDS).map(Number);
}
