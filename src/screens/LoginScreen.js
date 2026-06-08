import React from 'react';
import { ScrollView, View, Image, Pressable, Text, StyleSheet } from 'react-native';
import { Input } from '../components/Input';
import { logoImage, brightRed, text } from '../constants/theme';

export function LoginScreen({ login, setLogin, onEnter }) {
  return (
    <ScrollView style={styles.loginScroll} contentContainerStyle={styles.loginContent}>
      <Image source={logoImage} style={styles.loginLogo} resizeMode="contain" />
      <View style={styles.loginFields}>
        <Input
          placeholder="Nome de Usuario"
          icon="person-outline"
          value={login.username}
          onChangeText={(username) => setLogin({ ...login, username })}
        />
        <Input
          placeholder="Senha"
          icon="lock-closed"
          secure
          value={login.password}
          onChangeText={(password) => setLogin({ ...login, password })}
        />
        <Pressable style={styles.loginButton} onPress={onEnter}>
          <Text style={styles.loginButtonText}>ENTRAR</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loginScroll: { flex: 1, backgroundColor: '#000' },
  loginContent: { flexGrow: 1, minHeight: 620, justifyContent: 'center', paddingHorizontal: 28, paddingVertical: 38, backgroundColor: '#000' },
  loginLogo: { width: '100%', height: 150, marginBottom: 56 },
  loginFields: { gap: 18 },
  loginButton: { alignSelf: 'center', minWidth: 112, height: 38, borderRadius: 20, backgroundColor: brightRed, alignItems: 'center', justifyContent: 'center', marginTop: 30 },
  loginButtonText: { color: text, fontSize: 16, fontWeight: '900' },
});