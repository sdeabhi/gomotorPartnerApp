import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const ONBOARDING_DATA = [
  {
    id: '1',
    title: 'Partner with us in\nProsper!',
    image: require('../src/assets/onboarding1.png'),
  },
  {
    id: '2',
    title: 'Expertise and Integrity,\nStronger Together !',
    image: require('../src/assets/onboarding2.png'),
  },
  {
    id: '3',
    title: 'Increase your\nRevenue!',
    image: require('../src/assets/onboarding3.png'),
  },
  {
    id: '4',
    title: 'Gain Credibility\nWith Customers!',
    image: require('../src/assets/onboarding4.png'),
  },
];

const TOP_HEIGHT = height * 0.62;
const BOTTOM_HEIGHT = height - TOP_HEIGHT;
const CARD_HEIGHT = 130;
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 55 : (RNStatusBar.currentHeight ?? 24);

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleSkipToLogin = () => {
    router.replace('/login');
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
    } else {
      router.back();
    }
  };

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Split backgrounds */}
      <View style={[styles.bgTop, { height: TOP_HEIGHT }]} />
      <View style={[styles.bgBottom, { height: BOTTOM_HEIGHT }]} />

      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={20} color="#0767B6" />
        </TouchableOpacity>
      </View>

      {/* Scrollable slides */}
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        bounces={false}
        style={styles.flatList}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* Illustration */}
            <View style={styles.imageWrapper}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="contain"
              />
            </View>

            {/* Floating white card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          </View>
        )}
      />

      {/* Bottom actions — fixed at bottom, reacts to currentIndex */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.button} onPress={handleSkipToLogin}>
          <Text style={styles.buttonText}>Skip to login</Text>
        </TouchableOpacity>

        <View style={styles.pagination}>
          {ONBOARDING_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0767B6',
  },
  bgBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F0F2F5',
  },
  header: {
    position: 'absolute',
    top: STATUS_BAR_HEIGHT + 16,
    left: 20,
    zIndex: 20,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  flatList: {
    flex: 1,
  },
  slide: {
    width,
    height,
  },
  imageWrapper: {
    position: 'absolute',
    top: STATUS_BAR_HEIGHT + 70,
    left: 0,
    right: 0,
    bottom: BOTTOM_HEIGHT + 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  card: {
    position: 'absolute',
    top: TOP_HEIGHT - 50,
    left: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    minHeight: CARD_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 32,
  },
  bottomActions: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 40 : 24,
    left: 20,
    right: 20,
    zIndex: 20,
  },
  button: {
    backgroundColor: '#0767B6',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    height: 4,
    borderRadius: 2,
    marginHorizontal: 4,
  },
  dotActive: {
    width: 20,
    backgroundColor: '#0767B6',
  },
  dotInactive: {
    width: 20,
    backgroundColor: '#C8CDD4',
  },
});
