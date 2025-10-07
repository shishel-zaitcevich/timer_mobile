import { Audio } from 'expo-av';

export async function beep() {
  try {
    const { sound } = await Audio.Sound.createAsync(
      require('../../../assets/beep.mp3') // добавь файл beep.mp3 в /assets
    );
    await sound.playAsync();
  } catch (error) {
    console.warn('Ошибка beep:', error);
  }
}
