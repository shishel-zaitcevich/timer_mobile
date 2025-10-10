import { View, Text, StyleSheet } from 'react-native';

interface Props {
  elapsed: number;
  running: boolean;
  paused: boolean;
}

export default function TimeDisplay({ elapsed, running, paused }: Props) {
  const formatTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}:${String(seconds).padStart(2, '0')}`;
  };

  const getStatusText = () => {
    if (!running) return 'Готов к запуску';
    if (paused) return 'Пауза';
    return 'Идёт отсчёт';
  };

  const getStatusColor = () => {
    if (!running) return '#888';
    if (paused) return '#FFA500';
    return '#4CAF50';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timeText}>{formatTime(elapsed)}</Text>
      <Text style={[styles.statusText, { color: getStatusColor() }]}>
        {getStatusText()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  timeText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#fff',
    fontVariant: ['tabular-nums'],
    letterSpacing: 4,
  },
  statusText: {
    fontSize: 18,
    marginTop: 8,
    fontWeight: '600',
  },
});
