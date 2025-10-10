import { View, Text, StyleSheet, Animated } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { useTimer } from '../model/useTimer';
import TimeDisplay from '../../../entities/ui/TimeDisplay';
import NotificationMode from '../../../features/notificationMode/ui/NotificationMode';
import SetInterval from '../../../features/setInterval/ui/SetInterval';
import TimerControl from '../../../features/timerControl/ui/TimerControl';
import TimeSummaryModal from '../../../features/timeSummaryModal/ui/TimeSummaryModal';

export default function Timer() {
  const [intervalMinutes, setIntervalMinutes] = useState(10);
  const [mode, setMode] = useState<'speech' | 'beep' | 'off'>('speech');
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Анимации для каждого элемента
  const fadeAnims = {
    title: useRef(new Animated.Value(0)).current,
    clock: useRef(new Animated.Value(0)).current,
    display: useRef(new Animated.Value(0)).current,
    interval: useRef(new Animated.Value(0)).current,
    mode: useRef(new Animated.Value(0)).current,
    control: useRef(new Animated.Value(0)).current,
  };

  const { elapsed, start, stop } = useTimer(
    intervalMinutes,
    mode,
    running,
    paused
  );

  // Обновление текущего времени каждую секунду
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${h}ч ${m}м ${s}с`);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Анимация появления элементов при монтировании
  useEffect(() => {
    const animations = [
      { anim: fadeAnims.title, delay: 0 },
      { anim: fadeAnims.clock, delay: 100 },
      { anim: fadeAnims.display, delay: 200 },
      { anim: fadeAnims.interval, delay: 300 },
      { anim: fadeAnims.mode, delay: 400 },
      { anim: fadeAnims.control, delay: 500 },
    ];

    animations.forEach(({ anim, delay }) => {
      setTimeout(() => {
        Animated.timing(anim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start();
      }, delay);
    });
  }, []);

  const handleStart = () => {
    start();
    setRunning(true);
  };

  const handleStop = () => {
    stop();
    setRunning(false);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnims.title }}>
        <Text style={styles.title}>
          ⏱️ Таймер с озвучкой специально для Тучки
        </Text>
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnims.clock }}>
        <Text style={styles.currentTime}>Текущее время: {currentTime}</Text>
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnims.display }}>
        <TimeDisplay elapsed={elapsed} running={running} paused={paused} />
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnims.interval }}>
        <SetInterval value={intervalMinutes} onChange={setIntervalMinutes} />
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnims.mode }}>
        <NotificationMode mode={mode} onChange={setMode} />
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnims.control }}>
        <TimerControl
          running={running}
          paused={paused}
          onStart={handleStart}
          onStop={handleStop}
          onPause={() => setPaused(true)}
          onResume={() => setPaused(false)}
        />
      </Animated.View>

      <TimeSummaryModal
        visible={modalVisible}
        elapsed={elapsed}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  currentTime: {
    fontSize: 18,
    color: '#dcebebff',
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 10,
  },
});
