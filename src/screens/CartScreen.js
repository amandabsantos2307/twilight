import React from 'react';
import { View, ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { BookCover } from '../components/BookCover';
import { money, deepRed, brightRed, text } from '../constants/theme';

export function CartScreen({ items, onCheckout }) {
  return (
    <View style={styles.cartPage}>
      <View style={styles.cartPanel}>
        {items.length ? (
          <ScrollView style={styles.cartList} contentContainerStyle={styles.cartListContent}>
            {items.map((book) => (
              <View key={book.id} style={styles.cartItem}>
                <BookCover book={book} tiny />
                <View style={styles.cartInfo}>
                  <Text style={styles.cartTitle}>{book.title}</Text>
                  <Text style={styles.cartPrice}>{money(book.price)}</Text>
                  <Text style={styles.cartInstallments}>12x R$5,23</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        ) : (
          <Text style={styles.emptyCartText}>Nenhum item no carrinho.</Text>
        )}
        <Pressable style={[styles.buyButton, !items.length && styles.disabledButton]} onPress={onCheckout} disabled={!items.length}>
          <Text style={styles.buyButtonText}>COMPRAR</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cartPage: { flex: 1, alignItems: 'center', paddingBottom: 80 },
  cartPanel: { width: '82%', minHeight: 474, backgroundColor: deepRed, borderRadius: 42, paddingHorizontal: 24, paddingVertical: 32 },
  cartList: { maxHeight: 340 },
  cartListContent: { paddingBottom: 16 },
  cartItem: { flexDirection: 'row', gap: 16, marginBottom: 24, alignItems: 'flex-start' },
  cartInfo: { flex: 1, paddingTop: 10 },
  cartTitle: { color: text, fontSize: 13, fontWeight: '800' },
  cartPrice: { color: text, fontSize: 24, fontWeight: '900', marginTop: 2 },
  cartInstallments: { color: text, fontSize: 11, fontWeight: '700' },
  emptyCartText: { color: text, fontSize: 16, fontWeight: '800', textAlign: 'center', marginTop: 120 },
  buyButton: { alignSelf: 'center', marginTop: 'auto', minWidth: 98, height: 34, borderRadius: 18, backgroundColor: brightRed, alignItems: 'center', justifyContent: 'center' },
  buyButtonText: { color: text, fontSize: 10, fontWeight: '900' },
  disabledButton: { opacity: 0.45 },
});