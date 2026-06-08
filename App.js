import React, { useState } from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Constantes
import { books, red } from './src/constants/theme';

// ComponentesGlobais
import { Header } from './src/components/Header';

// Telas
import { LoginScreen } from './src/screens/LoginScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { CartScreen } from './src/screens/CartScreen';
import { CheckoutScreen } from './src/screens/CheckoutScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SuccessScreen } from '../twilight/src/screens/SuccessScreen';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [selectedBook, setSelectedBook] = useState(books[0]);
  const [cartItems, setCartItems] = useState([]);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [login, setLogin] = useState({ username: '', password: '' });

  const openDetail = (book) => {
    setSelectedBook(book);
    setScreen('detail');
  };

  const addToCart = (book) => {
    setCartItems((items) => (items.some((item) => item.id === book.id) ? items : [...items, book]));
    setScreen('cart');
  };

  const buyNow = (book) => {
    setCheckoutItems([book]);
    setScreen('checkout');
  };

  const buyCart = () => {
    setCheckoutItems(cartItems);
    setScreen('checkout');
  };

  const finishPurchase = () => {
    const boughtIds = new Set(checkoutItems.map((item) => item.id));
    setCartItems((items) => items.filter((item) => !boughtIds.has(item.id)));
    setCheckoutItems([]);
    setScreen('success');
  };

  const goBack = () => {
    if (screen === 'checkout') {
      setScreen(cartItems.length ? 'cart' : 'detail');
      return;
    }
    if (screen === 'profile' || screen === 'cart' || screen === 'detail') {
      setScreen('home');
      return;
    }
    setScreen('home');
  };

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="light" />
      {screen === 'login' ? (
        <LoginScreen login={login} setLogin={setLogin} onEnter={() => setScreen('home')} />
      ) : (
        <>
          <Header
            canGoBack={screen !== 'home' && screen !== 'success'}
            cartCount={cartItems.length}
            onBack={goBack}
            onHome={() => setScreen('home')}
            onCart={() => setScreen('cart')}
            onProfile={() => setScreen('profile')}
          />
          {screen === 'home' && <HomeScreen onSelect={openDetail} />}
          {screen === 'detail' && (
            <DetailScreen book={selectedBook} onAdd={() => addToCart(selectedBook)} onBuy={() => buyNow(selectedBook)} />
          )}
          {screen === 'cart' && <CartScreen items={cartItems} onCheckout={buyCart} />}
          {screen === 'checkout' && <CheckoutScreen items={checkoutItems} onBuy={finishPurchase} />}
          {screen === 'profile' && <ProfileScreen login={login} />}
          {screen === 'success' && <SuccessScreen onBackHome={() => setScreen('home')} />}
        </>
      )}
      {screen !== 'login' && screen !== 'success' && <View style={styles.bottomBar} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    backgroundColor: '#000',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,  
    right: 0,
    bottom: 0,
    height: 38,
    backgroundColor: red,
  },
});  