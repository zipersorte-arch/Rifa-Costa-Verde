// src/screens/HomeScreen.js
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {CampaignService} from '../services/api.service';

const HomeScreen = ({navigation}) => {
  const [featuredCampaigns, setFeaturedCampaigns] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      const [featured, regular] = await Promise.all([
        CampaignService.getFeaturedCampaigns(),
        CampaignService.getActiveCampaigns(),
      ]);
      setFeaturedCampaigns(featured.data || []);
      setCampaigns(regular.data || []);
    } catch (error) {
      console.error('Error loading campaigns:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadCampaigns();
  };

  const renderCampaignCard = ({item}) => {
    const progress = (item.paid_numbers / item.qty_numbers) * 100;
    const remaining = item.qty_numbers - item.paid_numbers;

    return (
      <TouchableOpacity
        style={styles.campaignCard}
        onPress={() =>
          navigation.navigate('CampaignDetails', {campaign: item})
        }>
        <Image
          source={{uri: item.image_path}}
          style={styles.campaignImage}
          resizeMode="cover"
        />
        <View style={styles.campaignBadge}>
          <Text style={styles.badgeText}>
            {item.status_display === '1' ? '🔥 QUENTE' : '⚡ NOVO'}
          </Text>
        </View>
        <View style={styles.campaignContent}>
          <Text style={styles.campaignTitle}>{item.name}</Text>
          <Text style={styles.campaignSubtitle}>{item.subtitle}</Text>

          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>A partir de</Text>
            <Text style={styles.priceValue}>
              R$ {parseFloat(item.price).toFixed(2)}
            </Text>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, {width: `${progress}%`}]} />
            </View>
            <View style={styles.progressText}>
              <Text style={styles.progressLabel}>
                {item.paid_numbers} vendidos
              </Text>
              <Text style={styles.progressLabel}>{remaining} disponíveis</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.participateButton}>
            <Text style={styles.participateButtonText}>Participar Agora</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderFeaturedCard = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.featuredCard}
        onPress={() =>
          navigation.navigate('CampaignDetails', {campaign: item})
        }>
        <Image
          source={{uri: item.image_path}}
          style={styles.featuredImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.featuredGradient}>
          <Text style={styles.featuredTitle}>{item.name}</Text>
          <Text style={styles.featuredPrice}>
            R$ {parseFloat(item.price).toFixed(2)}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>🎯 RifaMax</Text>
            <Text style={styles.headerSubtitle}>Escolha sua sorte</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Winners')}
            style={styles.winnersButton}>
            <Icon name="trophy" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>1.247</Text>
            <Text style={styles.statLabel}>Ganhadores</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>R$ 2.5M</Text>
            <Text style={styles.statLabel}>Distribuídos</Text>
          </View>
        </View>

        {/* Featured Campaigns */}
        {featuredCampaigns.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚡ Em Destaque</Text>
            <FlatList
              horizontal
              data={featuredCampaigns}
              renderItem={renderFeaturedCard}
              keyExtractor={item => item.id.toString()}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            />
          </View>
        )}

        {/* Regular Campaigns */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Campanhas Ativas</Text>
          <FlatList
            data={campaigns}
            renderItem={renderCampaignCard}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  winnersButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF3366',
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  featuredList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  featuredCard: {
    width: 300,
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 16,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featuredPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
  },
  campaignCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  campaignImage: {
    width: '100%',
    height: 200,
  },
  campaignBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FF3366',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  campaignContent: {
    padding: 20,
  },
  campaignTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  campaignSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
    gap: 8,
  },
  priceLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
  priceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF3366',
    borderRadius: 4,
  },
  progressText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
  participateButton: {
    backgroundColor: '#FF3366',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  participateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
