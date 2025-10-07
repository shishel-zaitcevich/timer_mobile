import { Text, StyleSheet } from 'react-native';
import { formatTime } from '../lib/formatTime';

interface Props {
  elapsed: number;
  running: boolean;
  paused: boolean;
}

export default function TimeDisplay({ elapsed, running, paused }: Props) {
  return (
    <Text style={styles.time}>
      {running ? (paused ? 'Пауза' : formatTime(elapsed)) : '00:00'}
    </Text>
  );
}

const styles = StyleSheet.create({
  time: {
    fontSize: 32,
    color: '#0f0',
    fontFamily: 'monospace',
  },
});
