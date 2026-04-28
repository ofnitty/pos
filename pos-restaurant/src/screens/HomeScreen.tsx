import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { HomeCard } from '../components/HomeCard';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200' }}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay} />
        
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🍽️</Text>
          <Text style={styles.logoText}>GourmetPOS</Text>
        </View>

        <View style={styles.cardsContainer}>
          <HomeCard
            title="Pedido Rápido"
            subtitle="Balcão e retirada"
            icon="🛒"
            color={COLORS.primary}
            onPress={() => setCurrentScreen('catalog')}
          />
          
          <HomeCard
            title="Gerir Mesas"
            subtitle="Salão e atendimento"
            icon="🪑"
            color={COLORS.success}
            onPress={() => setCurrentScreen('tables')}
          />
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.3,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.xxl,
    paddingTop: SPACING.xxxl * 2,
  },
  logo: {
    fontSize: 36,
    marginRight: SPACING.md,
  },
  logoText: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xxl,
    paddingHorizontal: SPACING.xxl,
  },
});
