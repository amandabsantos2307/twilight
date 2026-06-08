import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { red, text } from '../constants/theme';

export function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  infoRow: {
    width: '100%',
    backgroundColor: red,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  infoLabel: { color: text, fontSize: 9, fontWeight: '900', opacity: 0.78 },
  infoValue: { color: text, fontSize: 13, fontWeight: '800', marginTop: 4 },
});