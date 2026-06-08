import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { red, text } from '../constants/theme';

export function Input({ placeholder, icon, secure, value, onChangeText }) {
  return (
    <View style={styles.inputWrap}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={text}
        secureTextEntry={secure}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
      <Ionicons name={icon} size={18} color={text} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrap: {
    height: 34,
    backgroundColor: red,
    borderRadius: 18,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: text,
    fontSize: 12,
    fontStyle: 'italic',
    fontWeight: '700',
    padding: 0,
  },
});