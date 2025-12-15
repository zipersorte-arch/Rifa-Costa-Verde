import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';

const WinnersScreen = () => {
  const winners = [
    {id: '1', name: 'Maria S.', prize: 'iPhone 15 Pro', date: '15/12/2024'},
    {id: '2', name: 'João P.', prize: 'R$ 10.000', date: '12/12/2024'},
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Ganhadores</Text>
      <FlatList
        data={winners}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.prize}>{item.prize}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 20, paddingTop: 60},
  title: {fontSize: 28, fontWeight: 'bold', marginBottom: 20},
  card: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 12},
  name: {fontSize: 18, fontWeight: 'bold'},
  prize: {fontSize: 16, color: '#10B981', marginTop: 4},
  date: {fontSize: 14, color: '#8E8E93', marginTop: 4},
});

export default WinnersScreen;
