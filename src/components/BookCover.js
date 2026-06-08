import React from 'react';
import { Image, StyleSheet } from 'react-native';

export function BookCover({ book, large, tiny }) {
  const sizeStyle = large ? styles.coverLarge : tiny ? styles.coverTiny : styles.coverSmall;
  return <Image source={book.image} style={[styles.cover, sizeStyle]} resizeMode="contain" />;
}

const styles = StyleSheet.create({
  cover: {
    overflow: 'hidden',
    alignSelf: 'center',
    backgroundColor: '#050505',
    borderRadius: 2,
  },
  coverSmall: { width: '100%', aspectRatio: 0.62 },
  coverLarge: { width: 174, height: 264 },
  coverTiny: { width: 78, height: 118 },
});