import { View, StyleSheet } from 'react-native';
import Button from '../../../shared/ui/Button';

interface Props {
  running: boolean;
  paused: boolean;
  onStart: () => void;
  onStop: () => void;
  onPause: () => void;
  onResume: () => void;
}

export default function TimerControl({
  running,
  paused,
  onStart,
  onStop,
  onPause,
  onResume,
}: Props) {
  return (
    <View style={styles.container}>
      {!running ? (
        <Button onPress={onStart}>Старт</Button>
      ) : paused ? (
        <Button onPress={onResume}>Продолжить</Button>
      ) : (
        <Button onPress={onPause}>Пауза</Button>
      )}
      {running && <Button onPress={onStop}>Стоп</Button>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginTop: 10 },
});
