import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { brightRed, text } from '../constants/theme';

export function PillButton({ label, onPress }) {
  return (
    <Pressable style={styles.pillButton} onPress={onPress}>
      <Text style={styles.pillText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pillButton: {
    flex: 1,
    minHeight: 34,
    borderRadius: 18,
    backgroundColor: brightRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  pillText: {
    color: text,
    fontSize: 8,
    fontWeight: '900',
    textAlign: 'center',
  },
});