import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

const CheckoutScreen = ({route, navigation}) => {
  const {campaign, selectedNumbers, totalPrice} = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Finalizar Pedido</Text>
      <View style={styles.card}>
        <Text style={styles.campaignName}>{campaign.name}</Text>
        <Text style={styles.numbers}>{selectedNumbers.length} números selecionados</Text>
        <Text style={styles.total}>Total: R$ {totalPrice.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Payment', route.params)}>
        <Text style={styles.buttonText}>Ir para Pagamento</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', marginTop: 60, marginBottom: 20},
  card: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, marginBottom: 20},
  campaignName: {fontSize: 18, fontWeight: 'bold', marginBottom: 12},
  numbers: {fontSize: 16, color: '#8E8E93', marginBottom: 8},
  total: {fontSize: 24, fontWeight: 'bold', color: '#10B981'},
  button: {backgroundColor: '#FF3366', borderRadius: 12, padding: 16, alignItems: 'center'},
  buttonText: {color: '#FFFFFF', fontSize: 16, fontWeight: 'bold'},
});

export default CheckoutScreen;
