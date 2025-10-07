import { useState, useEffect, useRef } from 'react';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { formatIntervalWithPastTense } from '../../../entities/lib/formatIntervalWithPastTense';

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
  const isSpeakingRef = useRef(false);

  // === Звуковой сигнал ===
  const playBeep = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('@/assets/beep.mp3'), // добавь свой звуковой файл в assets
        { shouldPlay: true }
      );
      await sound.playAsync();
    } catch (error) {
      console.warn('Ошибка при воспроизведении сигнала:', error);
    }
  };

  // === Озвучка ===
  const speak = async (text: string) => {
    if (isSpeakingRef.current) return;
    isSpeakingRef.current = true;
    try {
      await Speech.speak(text, { language: 'ru-RU', rate: 1.0 });
    } catch (e) {
      console.warn('Speech error:', e);
    } finally {
      isSpeakingRef.current = false;
    }
  };

  // === Основной эффект таймера ===
  useEffect(() => {
    if (!running || !startTime) return;

    const timer = setInterval(() => {
      if (!paused) {
        const now = Date.now();
        const totalElapsed = now - startTime - totalPaused;
        setElapsed(totalElapsed);

        const sinceLast = now - lastNotifyRef.current;

        if (sinceLast >= intervalMinutes * 60000 && intervalMinutes > 0) {
          const timeStr = new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
          });
          const intervalStr = formatIntervalWithPastTense(intervalMinutes);

          lastNotifyRef.current = now;

          if (mode === 'speech') {
            speak(`${intervalStr}. Сейчас ${timeStr}`);
          } else if (mode === 'beep') {
            playBeep();
          }
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [running, paused, startTime, totalPaused, intervalMinutes, mode]);

  // === Управление таймером ===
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
    // ⚠️ elapsed не обнуляем, чтобы можно было показать модалку с итогом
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
