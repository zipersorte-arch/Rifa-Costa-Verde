import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';

const PaymentScreen = ({navigation}) => {
  const handlePix = () => {
    Alert.alert('PIX', 'QR Code gerado! (integração necessária)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha a forma de pagamento</Text>
      <TouchableOpacity style={styles.paymentButton} onPress={handlePix}>
        <Text style={styles.paymentText}>🔲 Pagar com PIX</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.paymentButton}>
        <Text style={styles.paymentText}>💳 Cartão de Crédito</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 20, paddingTop: 80},
  title: {fontSize: 24, fontWeight: 'bold', marginBottom: 30},
  paymentButton: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, marginBottom: 16, alignItems: 'center'},
  paymentText: {fontSize: 18, fontWeight: 'bold'},
});

export default PaymentScreen;
