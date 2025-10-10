import { useState, useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useAudioPlayer, AudioSource } from 'expo-audio';
import { Platform } from 'react-native';
import { formatIntervalWithPastTense } from '../../../entities/lib/formatIntervalWithPastTense';
import {
  getIntervalSound,
  hasIntervalSound,
} from '../../../entities/lib/intervalSounds';

// Настройка обработчика уведомлений
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, // Показывать баннер уведомления (вверху экрана)
    shouldShowList: true, // Показывать в списке уведомлений (шторка)
    shouldPlaySound: true, // Воспроизводить звук
    shouldSetBadge: false, // Не показывать badge на иконке приложения
  }),
});

export function useTimer(
  intervalMinutes: number,
  mode: 'speech' | 'beep' | 'off',
  running: boolean,
  paused: boolean
) {
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [pauseTime, setPauseTime] = useState<number | null>(null);
  const [totalPaused, setTotalPaused] = useState(0);
  const lastNotifyRef = useRef<number>(0);

  // Beep для режима "Сигнал" без голоса
  const beepPlayer = useAudioPlayer(
    require('../../../../assets/beep.mp3') as AudioSource
  );

  // Голосовой файл для текущего интервала (если есть)
  const intervalSound = getIntervalSound(intervalMinutes);
  const voicePlayer = useAudioPlayer(
    intervalSound || (require('../../../../assets/beep.mp3') as AudioSource)
  );

  // Запрос разрешений на уведомления при монтировании
  useEffect(() => {
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Разрешение на уведомления не получено');
      }
    };
    requestPermissions();
  }, []);

  // Воспроизведение звукового сигнала (для режима beep)
  const playBeep = async () => {
    try {
      beepPlayer.volume = 1.0; // Максимальная громкость
      beepPlayer.seekTo(0);
      beepPlayer.play();
    } catch (error) {
      console.warn('Ошибка при воспроизведении сигнала:', error);
    }
  };

  // Воспроизведение голосового уведомления
  const playVoice = async () => {
    try {
      voicePlayer.volume = 1.0; // Максимальная громкость
      voicePlayer.seekTo(0);
      voicePlayer.play();
    } catch (error) {
      console.warn('Ошибка при воспроизведении голоса:', error);
    }
  };

  // Отправка уведомления
  const sendNotification = async (intervalStr: string) => {
    try {
      if (mode === 'speech') {
        // Режим "Уведомление"
        if (hasIntervalSound(intervalMinutes)) {
          // Если есть голосовой файл - проигрываем его
          await playVoice();

          // И показываем тихое уведомление (без звука, только текст)
          await Notifications.scheduleNotificationAsync({
            content: {
              title: '⏱️ Таймер',
              body: intervalStr,
              sound: false, // Без системного звука, т.к. уже играет голос
              priority: Notifications.AndroidNotificationPriority.HIGH,
            },
            trigger: null,
          });
        } else {
          // Если нет голосового файла - обычное уведомление с системным звуком
          await Notifications.scheduleNotificationAsync({
            content: {
              title: '⏱️ Таймер',
              body: intervalStr,
              sound: true,
              priority: Notifications.AndroidNotificationPriority.HIGH,
            },
            trigger: null,
          });
        }
      } else if (mode === 'beep') {
        // Режим "Сигнал" - только beep.mp3 без уведомления
        await playBeep();
      }
    } catch (error) {
      console.warn('Ошибка при отправке уведомления:', error);
    }
  };

  // Основной эффект таймера
  useEffect(() => {
    if (!running || !startTime) return;

    const timer = setInterval(() => {
      if (!paused) {
        const now = Date.now();
        const totalElapsed = now - startTime - totalPaused;
        setElapsed(totalElapsed);

        const sinceLast = now - lastNotifyRef.current;
        if (sinceLast >= intervalMinutes * 60000 && intervalMinutes > 0) {
          const intervalStr = formatIntervalWithPastTense(intervalMinutes);
          lastNotifyRef.current = now;

          if (mode !== 'off') {
            sendNotification(intervalStr);
          }
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [running, paused, startTime, totalPaused, intervalMinutes, mode]);

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      beepPlayer.pause();
      voicePlayer.pause();
    };
  }, []);

  const start = () => {
    const now = Date.now();
    setStartTime(now);
    setElapsed(0);
    setTotalPaused(0);
    setPauseTime(null);
    lastNotifyRef.current = now;
  };

  const stop = () => {
    setStartTime(null);
    setPauseTime(null);
    // Отменяем все запланированные уведомления
    Notifications.cancelAllScheduledNotificationsAsync();
  };

  const pause = () => {
    if (!paused) {
      setPauseTime(Date.now());
    } else if (pauseTime) {
      const pausedDuration = Date.now() - pauseTime;
      setTotalPaused((prev) => prev + pausedDuration);
      setPauseTime(null);
    }
  };

  const resume = () => {
    if (pauseTime) {
      const pausedDuration = Date.now() - pauseTime;
      setTotalPaused((prev) => prev + pausedDuration);
      setPauseTime(null);
    }
  };

  return { elapsed, start, stop, pause, resume };
}
