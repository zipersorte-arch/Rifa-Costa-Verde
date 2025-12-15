// src/screens/CampaignDetailsScreen.js
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {CampaignService} from '../services/api.service';

const CampaignDetailsScreen = ({route, navigation}) => {
  const {campaign} = route.params;
  const [selectedNumbers, setSelectedNumbers] = useState([]);
  const [availableNumbers, setAvailableNumbers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAvailableNumbers();
  }, []);

  const loadAvailableNumbers = async () => {
    try {
      const response = await CampaignService.getAvailableNumbers(campaign.id);
      setAvailableNumbers(response.data || []);
    } catch (error) {
      console.error('Error loading numbers:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleNumber = number => {
    if (selectedNumbers.includes(number)) {
      setSelectedNumbers(selectedNumbers.filter(n => n !== number));
    } else {
      if (selectedNumbers.length >= campaign.max_purchase) {
        Alert.alert(
          'Limite atingido',
          `Você pode selecionar no máximo ${campaign.max_purchase} números`,
        );
        return;
      }
      setSelectedNumbers([...selectedNumbers, number]);
    }
  };

  const selectRandomNumbers = count => {
    const available = availableNumbers.filter(
      n => !selectedNumbers.includes(n.number),
    );
    const shuffled = available.sort(() => Math.random() - 0.5);
    const toSelect = shuffled
      .slice(0, Math.min(count, shuffled.length))
      .map(n => n.number);
    setSelectedNumbers([...selectedNumbers, ...toSelect]);
  };

  const clearSelection = () => {
    setSelectedNumbers([]);
  };

  const handleCheckout = () => {
    if (selectedNumbers.length < campaign.min_purchase) {
      Alert.alert(
        'Seleção insuficiente',
        `Selecione pelo menos ${campaign.min_purchase} números`,
      );
      return;
    }

    navigation.navigate('Checkout', {
      campaign,
      selectedNumbers,
      totalPrice: selectedNumbers.length * parseFloat(campaign.price),
    });
  };

  const renderNumber = ({item}) => {
    const isSelected = selectedNumbers.includes(item.number);
    const isSold = item.status === 'sold';

    return (
      <TouchableOpacity
        style={[
          styles.numberButton,
          isSelected && styles.numberSelected,
          isSold && styles.numberSold,
        ]}
        onPress={() => !isSold && toggleNumber(item.number)}
        disabled={isSold}>
        <Text
          style={[
            styles.numberText,
            isSelected && styles.numberTextSelected,
            isSold && styles.numberTextSold,
          ]}>
          {String(item.number).padStart(4, '0')}
        </Text>
      </TouchableOpacity>
    );
  };

  const totalPrice = selectedNumbers.length * parseFloat(campaign.price);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-left" size={24} color="#000000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes da Campanha</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView>
        <Image
          source={{uri: campaign.image_path}}
          style={styles.campaignImage}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <Text style={styles.title}>{campaign.name}</Text>
          <Text style={styles.subtitle}>{campaign.subtitle}</Text>

          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Valor por número</Text>
            <Text style={styles.priceValue}>
              R$ {parseFloat(campaign.price).toFixed(2)}
            </Text>
          </View>

          <View style={styles.quickSelectContainer}>
            <Text style={styles.sectionTitle}>Seleção Rápida</Text>
            <View style={styles.quickSelectButtons}>
              <TouchableOpacity
                style={styles.quickSelectButton}
                onPress={() => selectRandomNumbers(5)}>
                <Text style={styles.quickSelectText}>+5</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.quickSelectButton}
                onPress={() => selectRandomNumbers(10)}>
                <Text style={styles.quickSelectText}>+10</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.quickSelectButton}
                onPress={() => selectRandomNumbers(20)}>
                <Text style={styles.quickSelectText}>+20</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearSelection}>
                <Text style={styles.clearText}>Limpar</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.numbersSection}>
            <Text style={styles.sectionTitle}>Escolha seus números</Text>
            <FlatList
              data={availableNumbers}
              renderItem={renderNumber}
              keyExtractor={item => item.number.toString()}
              numColumns={5}
              scrollEnabled={false}
              columnWrapperStyle={styles.numbersRow}
            />
          </View>
        </View>
      </ScrollView>

      {selectedNumbers.length > 0 && (
        <View style={styles.checkoutBar}>
          <View>
            <Text style={styles.checkoutLabel}>
              {selectedNumbers.length} números selecionados
            </Text>
            <Text style={styles.checkoutTotal}>
              R$ {totalPrice.toFixed(2)}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}>
            <Text style={styles.checkoutButtonText}>Continuar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  campaignImage: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 20,
  },
  priceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  priceValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10B981',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  quickSelectContainer: {
    marginBottom: 24,
  },
  quickSelectButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  quickSelectButton: {
    flex: 1,
    backgroundColor: '#667eea',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  quickSelectText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  clearText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  numbersSection: {
    marginBottom: 100,
  },
  numbersRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  numberButton: {
    width: '18%',
    aspectRatio: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  numberSelected: {
    backgroundColor: '#FF3366',
    borderColor: '#FF3366',
  },
  numberSold: {
    backgroundColor: '#F5F5F5',
    opacity: 0.5,
  },
  numberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  numberTextSelected: {
    color: '#FFFFFF',
  },
  numberTextSold: {
    color: '#8E8E93',
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  checkoutLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  checkoutTotal: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
  },
  checkoutButton: {
    backgroundColor: '#FF3366',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CampaignDetailsScreen;
