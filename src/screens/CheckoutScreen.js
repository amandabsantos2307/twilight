import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { money, red, deepRed, brightRed, text } from '../constants/theme';

export function CheckoutScreen({ items, onBuy }) {
  const [payment, setPayment] = useState('Pix');
  const subtotal = useMemo(() => items.reduce((total, book) => total + book.price, 0), [items]);
  const shipping = 9.9;

  return (
    <ScrollView contentContainerStyle={styles.checkoutPage}>
      <View style={styles.checkoutPanel}>
        <Text style={styles.sectionTitle}>FORMA DE PAGAMENTO</Text>
        <View style={styles.paymentOptions}>
          {['Cartao de Credito', 'Debito', 'Pix'].map((method) => (
            <Pressable
              key={method}
              style={[styles.paymentButton, payment === method && styles.paymentButtonActive]}
              onPress={() => setPayment(method)}
            >
              <Text style={styles.paymentText}>{method}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>ADICIONE UM ENDERECO</Text>
        <CheckoutInput label="CEP" />
        <CheckoutInput label="RUA/AVENIDA" />
        <CheckoutInput label="NUMERO" />

        <Text style={styles.sectionTitle}>RESUMO DA COMPRA</Text>
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Itens</Text>
            <Text style={styles.summaryText}>{items.length}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Valor</Text>
            <Text style={styles.summaryText}>{money(subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Frete</Text>
            <Text style={styles.summaryText}>{money(shipping)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Pagamento</Text>
            <Text style={styles.summaryText}>{payment}</Text>
          </View>
        </View>

        <Pressable style={styles.checkoutButton} onPress={onBuy}>
          <Text style={styles.buyButtonText}>COMPRAR</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function CheckoutInput({ label }) {
  return (
    <View style={styles.checkoutInputBlock}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput style={styles.checkoutInput} />
    </View>
  );
}

const styles = StyleSheet.create({
  checkoutPage: { flexGrow: 1, alignItems: 'center', paddingBottom: 90 },
  checkoutPanel: { width: '82%', minHeight: 496, backgroundColor: deepRed, borderRadius: 42, paddingHorizontal: 28, paddingTop: 32, paddingBottom: 26 },
  sectionTitle: { color: text, fontSize: 10, fontWeight: '900', marginBottom: 8, marginTop: 14 },
  paymentOptions: { gap: 8, marginBottom: 12 },
  paymentButton: { height: 30, borderRadius: 16, backgroundColor: red, justifyContent: 'center', paddingHorizontal: 14, opacity: 0.75 },
  paymentButtonActive: { opacity: 1, borderWidth: 1, borderColor: text },
  paymentText: { color: text, fontSize: 9, fontWeight: '900' },
  checkoutInputBlock: { marginBottom: 9 },
  inputLabel: { color: text, fontSize: 8, fontWeight: '800', marginBottom: 4 },
  checkoutInput: { height: 28, borderRadius: 15, backgroundColor: red, color: text, paddingHorizontal: 12, fontSize: 11 },
  summary: { backgroundColor: red, borderRadius: 8, paddingHorizontal: 18, paddingVertical: 14, gap: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  summaryText: { color: text, fontSize: 10, fontWeight: '800' },
  checkoutButton: { alignSelf: 'center', minWidth: 96, height: 34, borderRadius: 18, backgroundColor: brightRed, alignItems: 'center', justifyContent: 'center', marginTop: 22 },
});