
import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

const OnboardingItem = ({ item }: { item: any }) => {
  const { width, height } = useWindowDimensions();

  return (
    <View style={[styles.container, { width, height }]}>
      <Image
        source={item.image}
        style={styles.image}
        resizeMode='cover'
      />
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingBottom:250
  },

  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    
  },
});




















// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   useWindowDimensions,
// } from 'react-native';

// const OnboardingItem = ({ item }: { item: any }) => {
//   const { width, height } = useWindowDimensions();

//   return (
//     <View style={[styles.container, { width, minHeight: height * 0.78 }]}>

//       {/* Single Image */}
//       <Image
//         source={item.image}
//         style={[
//           styles.image,
//           {
//             width: width * 0.95,
//             height: height * 0.43,
//           },
//         ]}
//         resizeMode="contain"
//       />

//       {/* Text Content */}
//       <View style={styles.textContainer}>

//         <Text style={styles.title}>
//           {item.title}
//         </Text>

//         <Text style={styles.description}>
//           {item.description}
//         </Text>

//       </View>

//     </View>
//   );
// };

// export default OnboardingItem;

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 15,
//   },

//   image: {
//     marginBottom: 28,
//   },

//   textContainer: {
//     width: '100%',
//     alignItems: 'center',
//     paddingHorizontal: 5,
//     //backgroundColor:'blue'
//   },

//   title: {
//     color: '#102951',
//     fontSize: 28,
//     lineHeight: 30,
//     fontWeight: '600',
//     textAlign: 'center',
//     marginBottom: 28,
//   },

//   description: {
//     color: '#263957',
//     fontSize: 18,
//     lineHeight: 21,
//     fontWeight: '400',
//     textAlign: 'center',
//     paddingHorizontal: 9,
//     //backgroundColor:'yellow'
//   },

// });
