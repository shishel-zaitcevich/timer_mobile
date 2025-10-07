import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  mode: 'speech' | 'beep' | 'off';
  onChange: (mode: 'speech' | 'beep' | 'off') => void;
}

export default function NotificationMode({ mode, onChange }: Props) {
  const modes = ['speech', 'beep', 'off'] as const;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Режим:</Text>
      {modes.map((m) => (
        <TouchableOpacity
          key={m}
          style={[styles.button, mode === m && styles.active]}
          onPress={() => onChange(m)}
        >
          <Text style={styles.text}>{m}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  label: { color: '#fff', marginRight: 10, fontSize: 18 },
  button: {
    padding: 8,
    backgroundColor: '#333',
    marginHorizontal: 5,
    borderRadius: 6,
  },
  text: { color: '#fff' },
  active: { backgroundColor: '#4CAF50' },
});
