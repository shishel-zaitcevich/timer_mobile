import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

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
  const { elapsed, start, stop } = useTimer(
    intervalMinutes,
    mode,
    running,
    paused
  );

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
      <Text style={styles.title}>⏱️ Таймер с озвучкой</Text>
      <TimeDisplay elapsed={elapsed} running={running} paused={paused} />
      <SetInterval value={intervalMinutes} onChange={setIntervalMinutes} />
      <NotificationMode mode={mode} onChange={setMode} />
      <TimerControl
        running={running}
        paused={paused}
        onStart={handleStart}
        onStop={handleStop}
        onPause={() => setPaused(true)}
        onResume={() => setPaused(false)}
      />
      <TimeSummaryModal
        visible={modalVisible}
        elapsed={elapsed}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
});
