import { View, Text, TextInput, StyleSheet } from 'react-native';
import React, { useState } from 'react';

interface Props {
  value: number;
  onChange: (val: number) => void;
}

export default function SetInterval({ value, onChange }: Props) {
  const [input, setInput] = useState(value.toString());

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Интервал (мин):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={input}
        onChangeText={(val) => {
          setInput(val);
          const num = parseInt(val);
          if (!isNaN(num) && num >= 1) onChange(num);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  label: { color: '#fff', fontSize: 18, marginRight: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#555',
    padding: 8,
    borderRadius: 5,
    width: 80,
    color: '#fff',
  },
});
