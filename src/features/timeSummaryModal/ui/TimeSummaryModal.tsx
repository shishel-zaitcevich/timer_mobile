import { Modal, View, Text, Button, StyleSheet } from 'react-native';
import { formatTime } from '../../../entities/lib/formatTime';

interface Props {
  visible: boolean;
  elapsed: number;
  onClose: () => void;
}

export default function TimeSummaryModal({ visible, elapsed, onClose }: Props) {
  return (
    <Modal transparent={true} visible={visible} animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Результат</Text>
          <Text style={styles.text}>
            Потраченное время: {formatTime(elapsed)}
          </Text>
          <Button title="Закрыть" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  title: { fontSize: 22, marginBottom: 10 },
  text: { fontSize: 18, marginBottom: 15 },
});
