import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BookCover } from '../components/BookCover';
import { PillButton } from '../components/PillButton';
import { money, deepRed, text } from '../constants/theme';

export function DetailScreen({ book, onAdd, onBuy }) {
  return (
    <ScrollView contentContainerStyle={styles.detailScroll}>
      <View style={styles.detailPanel}>
        <BookCover book={book} large />
        <Text style={styles.detailTitle}>{book.title}</Text>
        <Text style={styles.detailPrice}>{money(book.price)}</Text>
        <Text style={styles.detailInstallments}>12x R$5,23</Text>
        <View style={styles.rating}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Ionicons key={index} name="star" size={15} color={text} />
          ))}
        </View>
        <View style={styles.actionRow}>
          <PillButton label="ADICIONAR AO CARRINHO" onPress={onAdd} />
          <PillButton label="COMPRAR" onPress={onBuy} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  detailScroll: { flexGrow: 1, alignItems: 'center', paddingBottom: 92 },
  detailPanel: { width: '82%', minHeight: 484, backgroundColor: deepRed, borderRadius: 42, paddingHorizontal: 30, paddingTop: 36, paddingBottom: 30 },
  detailTitle: { color: text, fontSize: 13, fontWeight: '800', marginTop: 22 },
  detailPrice: { color: text, fontSize: 32, fontWeight: '900', lineHeight: 36 },
  detailInstallments: { color: text, fontSize: 12, fontWeight: '700' },
  rating: { alignSelf: 'flex-end', flexDirection: 'row', gap: 2, marginTop: -8, marginBottom: 22 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
});