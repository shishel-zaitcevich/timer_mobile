import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  mode: 'speech' | 'beep' | 'off';
  onChange: (mode: 'speech' | 'beep' | 'off') => void;
}

const MODE_LABELS = {
  speech: '🔊 Уведомление',
  beep: '🔔 Сигнал',
  off: '🔇 Выкл',
};

export default function NotificationMode({ mode, onChange }: Props) {
  const modes = ['speech', 'beep', 'off'] as const;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Режим:</Text>
      <View style={styles.buttonsRow}>
        {modes.map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.button, mode === m && styles.active]}
            onPress={() => onChange(m)}
            activeOpacity={0.7}
          >
            <Text style={[styles.text, mode === m && styles.activeText]}>
              {MODE_LABELS[m]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 10,
  },
  label: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 8,
    fontWeight: '600',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#333',
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  text: {
    color: '#aaa',
    fontSize: 16,
    fontWeight: '500',
  },
  active: {
    backgroundColor: '#4CAF50',
  },
  activeText: {
    color: '#fff',
  },
});
