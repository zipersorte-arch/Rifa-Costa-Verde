import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';

const MyNumbersScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Meus Números</Text>
    <Text style={styles.subtitle}>Seus números da sorte aparecerão aqui</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', marginBottom: 8},
  subtitle: {fontSize: 16, color: '#8E8E93'},
});

export default MyNumbersScreen;
