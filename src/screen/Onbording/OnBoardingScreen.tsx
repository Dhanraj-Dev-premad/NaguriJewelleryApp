
import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  StatusBar,
  useWindowDimensions,
  Image,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';

import OnboardingItem from './OnboardingItem';

import slides from '../../assets/OnBoardingAssets/slides';

const ONBOARDING_KEY = 'hasCompletedOnboarding';

const viewConfig = {
  viewAreaCoveragePercentThreshold: 50,
};

const OnBoardingScreen = () => {
  const navigation = useNavigation<any>();

  const { width, height } = useWindowDimensions();

  const [currentIndex, setCurrentIndex] = useState(0);

  const slidesRef = useRef<any>(null);

  const isLastSlide = currentIndex === slides.length - 1;

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      navigation.replace('LoginScreen');
    } catch (error) {
      console.log('Onboarding Error:', error);
    }
  };

  const handleNext = () => {
    if (isLastSlide) {
      finishOnboarding();
    } else {
      slidesRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      slidesRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    }
  };

  return (
    <View style={styles.container}>

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Background Images */}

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
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      {/* Bottom Cream Panel */}

      <View
        style={[
          styles.footer,
          {
            height: height * 0.395,
            borderTopLeftRadius: width * 0.29,
          },
        ]}
      >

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

        {/* Title */}

        <Text style={styles.title}>
          {slides[currentIndex].title}
        </Text>

        {/* Description */}

        <Text style={styles.description}>
          {slides[currentIndex].description}
        </Text>

        {/* Bottom Buttons */}

        <View style={styles.bottomNavigation}>

          <Pressable
            onPress={finishOnboarding}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>
              Skip
            </Text>
          </Pressable>

          <View style={styles.rightButtons}>

            {currentIndex > 0 && (
              <Pressable
                onPress={handlePrevious}
                style={styles.backButton}
              >
                <Text style={styles.backArrow}>←</Text>
              </Pressable>
            )}

            <Pressable
              onPress={handleNext}
              style={styles.nextButton}
            >
              <Image
               source={require('../../assets/OnBoardingAssets/button.png')}
            style={styles.logoImage}
            resizeMode="contain"
              >
               
              </Image>
               <Text style={styles.nextArrow}>→</Text>
              
            </Pressable>

          </View>

        </View>

      </View>

    </View>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: '#F7F3E9',

    alignItems: 'center',

    paddingTop: 36,
    paddingHorizontal: 23,
  },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  dot: {
    width: 10,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#000000',
  },

  activeDot: {
    backgroundColor: '#C88700',
    width: 11,
  },

  title: {
    color: '#C88700',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 36,
    marginBottom: 8,
  },

  description: {
    color: 'gray',
    fontSize: 18,
    lineHeight: 25,
    // fontWeight: '400',
    textAlign: 'center',
  },

  bottomNavigation: {
    position: 'absolute',
    bottom: 22,
    left: 0,
    right: 0,

    height: 60,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingLeft: 14,
  },

  skipButton: {
    height: 55,
    justifyContent: 'center',
  },

  skipText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '700',
  },

  rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },

  backButton: {
    width: 60,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  
  },

  backArrow: {
    color: '#C88700',
   fontSize: 50,
    fontWeight: '600',
     position:'absolute',
    top:-20
  },

  nextButton: {
    width: 80,
    height: 60,
    //backgroundColor: '#000000',
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -15,
  },
  logoImage:{


  },

  nextArrow: {
    color: '#FFFFFF',
    fontSize: 50,
    fontWeight: '400',
    position:'absolute',
    top:-15
  },

});























// import React, { useRef, useState } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
//   Animated,
//   FlatList,
//   Pressable,
// } from 'react-native';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// import OnboardingItem from './OnboardingItem';

// import slides from '../../assets/OnBoardingAssets/slides';
// import { useNavigation } from '@react-navigation/native';

// const ONBOARDING_KEY = 'hasCompletedOnboarding';

// const viewConfig = {
//   viewAreaCoveragePercentThreshold: 50,
// };

// const OnBoardingScreen = () => {
//   const navigation= useNavigation();

//   const [currentIndex, setCurrentIndex] = useState(0);

//   const slidesRef = useRef(null);

//   // Track current slide
//   const viewableItemsChanged = useRef(({ viewableItems }) => {
//     if (viewableItems.length > 0) {
//       setCurrentIndex(viewableItems[0].index ?? 0);
//     }
//   }).current;

//   const isLastSlide = currentIndex === slides.length - 1;

 

//   const finishOnboarding = async () => {
//     try {
//       await AsyncStorage.setItem(ONBOARDING_KEY, 'true');

//       navigation.replace('LoginScreen');

//     } catch (error) {
//       console.log('Onboarding Error:', error);
//     }
//   };

  

//   const handleSkip = () => {
//     finishOnboarding();
//   };

 
//   const handleGetStarted = () => {
//     finishOnboarding();
//   };

//   return (
//     <View style={styles.container}>

//       {/* Onboarding FlatList */}

//       <FlatList
//         ref={slidesRef}
//         data={slides}
//         renderItem={({ item }) => (
//           <OnboardingItem item={item} />
//         )}
//         horizontal
//         pagingEnabled
//         bounces={false}
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.id}
//         onViewableItemsChanged={viewableItemsChanged}
//         viewabilityConfig={viewConfig}
//       />

//       {/* Footer */}

//       <View style={styles.footer}>

//         {/* Pagination */}

//         <View style={styles.pagination}>

//           {slides.map((item, index) => (
//             <View
//               key={item.id}
//               style={[
//                 styles.dot,
//                 currentIndex === index && styles.activeDot,
//               ]}
//             />
//           ))}

//         </View>

//         {/* Skip / Get Started */}

//         {isLastSlide ? (

//           <Pressable
//             style={({ pressed }) => [
//               styles.startButton,
//               pressed && styles.buttonPressed,
//             ]}
//             onPress={handleGetStarted}
//           >
//             <Text style={styles.startButtonText}>
//               Get Started
//             </Text>
//           </Pressable>

//         ) : (

//           <Pressable
//             style={styles.skipButton}
//             onPress={handleSkip}
//           >
//             <Text style={styles.skipText}>
//               Skip
//             </Text>
//           </Pressable>

//         )}

//       </View>

//     </View>
//   );
// };

// export default OnBoardingScreen;



// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',

//   },

//   footer: {
//     width: '100%',
//     alignItems: 'center',
//     paddingHorizontal: 22,
//     paddingTop: 10,
//     paddingBottom:10,
//    // backgroundColor:'pink'
//   },

//   pagination: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 9,
//     marginBottom: 20,
   
//   },

//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 10,
//     backgroundColor: '#C9CAD7',
//   },

//   activeDot: {
//     backgroundColor: '#29285C',
//   },

//   skipButton: {
//     width: '100%',
//     height: 48,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom:80
//   },

//   skipText: {
//     color: '#29285C',
//     fontSize: 18,
//     fontWeight: '600',
//   },

//   startButton: {
//     width: '100%',
//     height: 55,
//     borderRadius: 30,
//     backgroundColor: '#078EAD',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom:73

//   },

//   startButtonText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '700',
//   },

//   buttonPressed: {
//     opacity: 0.8,
//   },

// });
