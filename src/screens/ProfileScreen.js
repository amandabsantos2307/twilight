import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InfoRow } from '../components/InfoRow';
import { deepRed, text } from '../constants/theme';

export function ProfileScreen({ login }) {
  return (
    <View style={styles.profilePage}>
      <View style={styles.profilePanel}>
        <Ionicons name="person-circle-outline" size={82} color={text} />
        <Text style={styles.profileTitle}>INFORMACOES DA CONTA</Text>
        <InfoRow label="Usuario" value={login.username || 'Nao informado'} />
        <InfoRow label="Senha" value={login.password ? '********' : 'Nao informada'} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profilePage: { flex: 1, alignItems: 'center', paddingBottom: 80 },
  profilePanel: { width: '82%', minHeight: 360, backgroundColor: deepRed, borderRadius: 42, alignItems: 'center', paddingHorizontal: 28, paddingVertical: 36 },
  profileTitle: { color: text, fontSize: 14, fontWeight: '900', marginTop: 10, marginBottom: 24 },
});