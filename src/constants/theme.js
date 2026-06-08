export const red = '#9d0909';
export const brightRed = '#e21414';
export const deepRed = '#7e0707';
export const text = '#fff7f4';

export const logoImage = require('../assets/twilight-logo.png');

export const books = [
  {
    id: 'twilight',
    title: 'Livro Crepusculo Serie Crepusculo Vol 1 Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-crepusculo.png'),
  },
  {
    id: 'moon',
    title: 'Livro Lua Nova Serie Crepusculo Vol 2 Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-lua-nova.png'),
  },
  {
    id: 'eclipse',
    title: 'Livro Eclipse Serie Crepusculo Vol 3 Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-eclipse.png'),
  },
  {
    id: 'dawn',
    title: 'Livro Amanhecer Serie Crepusculo Vol 4 Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-amanhecer.png'),
  },
  {
    id: 'midnight',
    title: 'Livro Sol Da Meia-Noite Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-sol-meia-noite.png'),
  },
  {
    id: 'box',
    title: 'Box Crepusculo Colecao Completa Stephenie Meyer',
    author: 'Stephenie Meyer',
    price: 53.1,
    image: require('../assets/book-box.png'),
  },
];

export const money = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });