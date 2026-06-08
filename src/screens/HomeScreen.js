import React from 'react';
import { View, TextInput, FlatList, Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BookCover } from '../components/BookCover';
import { books, money, red, deepRed, text } from '../constants/theme';

export function HomeScreen({ onSelect }) {
  return (
    <View style={styles.page}>
      <View style={styles.searchWrap}>
        <TextInput placeholder="Pesquise" placeholderTextColor="#fff7" style={styles.searchInput} />
        <Ionicons name="search" size={14} color={text} />
      </View>

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => (
          <Pressable style={styles.bookCard} onPress={() => onSelect(item)}>
            <BookCover book={item} small />
            <Text style={styles.cardTitle} numberOfLines={3}>{item.title}</Text>
            <Text style={styles.cardPrice}>{money(item.price)}</Text>
            <Text style={styles.cardInstallments}>12x R$5,23</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 16 },
  searchWrap: { height: 24, borderRadius: 14, backgroundColor: red, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  searchInput: { flex: 1, color: text, fontSize: 10, padding: 0 },
  grid: { paddingBottom: 76 },
  gridRow: { gap: 12, marginBottom: 22 },
  bookCard: { flex: 1, minHeight: 202, borderRadius: 8, backgroundColor: deepRed, padding: 8 },
  cardTitle: { color: text, fontSize: 8, fontWeight: '800', marginTop: 8, minHeight: 28 },
  cardPrice: { color: text, fontSize: 9, fontWeight: '900', marginTop: 3 },
  cardInstallments: { color: text, fontSize: 7, fontWeight: '700' },
});