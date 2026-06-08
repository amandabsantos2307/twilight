import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { deepRed, brightRed, text } from '../constants/theme';

export function SuccessScreen({ onBackHome }) {
  return (
    <View style={styles.successPage}>
      <View style={styles.successPanel}>
        <Ionicons name="checkmark-circle" size={76} color={text} />
        <Text style={styles.successTitle}>COMPRA FEITA COM SUCESSO!</Text>
        <Pressable style={styles.successButton} onPress={onBackHome}>
          <Text style={styles.buyButtonText}>VOLTAR</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  successPage: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  successPanel: { width: '86%', minHeight: 290, borderRadius: 42, backgroundColor: deepRed, alignItems: 'center', justifyContent: 'center', padding: 28 },
  successTitle: { color: text, fontSize: 25, fontWeight: '900', textAlign: 'center', marginTop: 18, marginBottom: 28 },
  successButton: { minWidth: 98, height: 34, borderRadius: 18, backgroundColor: brightRed, alignItems: 'center', justifyContent: 'center' },
  buyButtonText: { color: text, fontSize: 10, fontWeight: '900' },
});