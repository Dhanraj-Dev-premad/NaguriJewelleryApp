
import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  FlatList,
  Pressable,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import OnboardingItem from './OnboardingItem';

import slides from '../../assets/OnBoardingAssets/slides';
import { useNavigation } from '@react-navigation/native';

const ONBOARDING_KEY = 'hasCompletedOnboarding';

const viewConfig = {
  viewAreaCoveragePercentThreshold: 50,
};

const OnBoardingScreen = () => {
  const navigation= useNavigation();

  const [currentIndex, setCurrentIndex] = useState(0);

  const slidesRef = useRef(null);

  // Track current slide
  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const isLastSlide = currentIndex === slides.length - 1;

 

  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');

      navigation.replace('LoginScreen');

    } catch (error) {
      console.log('Onboarding Error:', error);
    }
  };

  

  const handleSkip = () => {
    finishOnboarding();
  };

 
  const handleGetStarted = () => {
    finishOnboarding();
  };

  return (
    <View style={styles.container}>

      {/* Onboarding FlatList */}

      <FlatList
        ref={slidesRef}
        data={slides}
        renderItem={({ item }) => (
          <OnboardingItem item={item} />
        )}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
      />

      {/* Footer */}

      <View style={styles.footer}>

        {/* Pagination */}

        <View style={styles.pagination}>

          {slides.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}

        </View>

        {/* Skip / Get Started */}

        {isLastSlide ? (

          <Pressable
            style={({ pressed }) => [
              styles.startButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleGetStarted}
          >
            <Text style={styles.startButtonText}>
              Get Started
            </Text>
          </Pressable>

        ) : (

          <Pressable
            style={styles.skipButton}
            onPress={handleSkip}
          >
            <Text style={styles.skipText}>
              Skip
            </Text>
          </Pressable>

        )}

      </View>

    </View>
  );
};

export default OnBoardingScreen;



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',

  },

  footer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom:10,
   // backgroundColor:'pink'
  },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginBottom: 20,
   
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: '#C9CAD7',
  },

  activeDot: {
    backgroundColor: '#29285C',
  },

  skipButton: {
    width: '100%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:80
  },

  skipText: {
    color: '#29285C',
    fontSize: 18,
    fontWeight: '600',
  },

  startButton: {
    width: '100%',
    height: 55,
    borderRadius: 30,
    backgroundColor: '#078EAD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:73

  },

  startButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  buttonPressed: {
    opacity: 0.8,
  },

});
