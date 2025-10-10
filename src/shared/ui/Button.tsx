import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import React from 'react';

interface Props {
  onPress: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export default function Button({ onPress, children, disabled }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    margin: 5,
    minWidth: 120,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  disabled: {
    backgroundColor: '#777',
  },
});
