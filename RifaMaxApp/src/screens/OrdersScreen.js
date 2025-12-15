import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const OrdersScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Meus Pedidos</Text>
    <Text style={styles.subtitle}>Seus pedidos aparecerão aqui</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', marginBottom: 8},
  subtitle: {fontSize: 16, color: '#8E8E93'},
});

export default OrdersScreen;
