import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { red, brightRed, text } from '../constants/theme';

export function Header({ canGoBack, cartCount, onBack, onHome, onCart, onProfile }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onHome} style={styles.brandHit}>
        <Text style={styles.brand}>TWILIGHT</Text>
      </Pressable>
      <View style={styles.headerIcons}>
        <Pressable onPress={onHome} style={styles.iconButton}>
          <Ionicons name="book" size={22} color={red} />
        </Pressable>
        <Pressable onPress={onCart} style={styles.iconButton}>
          <Ionicons name="cart" size={22} color={red} />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={onProfile} style={styles.iconButton}>
          <Ionicons name="person-circle-outline" size={24} color={red} />
        </Pressable>
      </View>
      {canGoBack && (
        <Pressable onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={red} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 128, paddingHorizontal: 22, paddingTop: 22 },
  brandHit: { alignSelf: 'flex-start' },
  brand: { color: text, fontSize: 25, fontWeight: '700', textShadowColor: red, textShadowRadius: 7 },
  headerIcons: { position: 'absolute', top: 56, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 34 },
  iconButton: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
  cartBadge: { position: 'absolute', right: 0, top: 1, minWidth: 14, height: 14, borderRadius: 7, backgroundColor: brightRed, alignItems: 'center', justifyContent: 'center' },
  cartBadgeText: { color: text, fontSize: 8, fontWeight: '900' },
  backButton: { position: 'absolute', left: 28, bottom: 16, width: 34, height: 34, justifyContent: 'center' },
});