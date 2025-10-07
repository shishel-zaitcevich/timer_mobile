import * as Speech from 'expo-speech';

export async function speak(text: string) {
  try {
    await Speech.stop();
    await Speech.speak(text, {
      language: 'ru-RU',
      rate: 0.9,
      pitch: 1.0,
    });
  } catch (e) {
    console.warn('Speech error:', e);
  }
}
