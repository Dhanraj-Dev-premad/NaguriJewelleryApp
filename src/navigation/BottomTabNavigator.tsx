
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import MaterialIcons from '@react-native-vector-icons/material-icons';

import HomeScreen from '../screen/BottomTabScreen.tsx/HomeScreen';
import ProfileScreen from '../screen/BottomTabScreen.tsx/ProfileScreen';

const Tab = createBottomTabNavigator();

// TEMPORARY SCREENS
// Replace these with your actual screens when available.

const WishlistScreen = () => (
  <View style={styles.placeholder}>
    <Text>Wishlist Screen</Text>
  </View>
);

const SearchScreen = () => (
  <View style={styles.placeholder}>
    <Text>Search Screen</Text>
  </View>
);

const CollectionScreen = () => (
  <View style={styles.placeholder}>
    <Text>Collection Screen</Text>
  </View>
);

const BottomTabNavigator = () => {

  return (

    <Tab.Navigator

      initialRouteName="Home"

      screenOptions={({route}) => ({

        headerShown: false,

        tabBarActiveTintColor: '#D49A00',

        tabBarInactiveTintColor: '#BDBDBD',

        tabBarHideOnKeyboard: true,

        // BOTTOM TAB BAR

        tabBarStyle: {
          height: 72,

          backgroundColor: '#050505',

          borderTopWidth: 2,
          borderTopColor: '#C88A0B',

          paddingTop: 7,
          paddingBottom: 7,

          elevation: 0,
        },

        // TAB LABEL

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '400',
          marginTop: 2,
        },

        // TAB ICON

        tabBarIcon: ({color, size, focused}) => {

          let iconName;

          switch (route.name) {

            case 'Home':
              iconName = focused ? 'home' : 'home';
              break;

            case 'Wishlist':
              iconName = 'favorite-border';
              break;

            case 'Search':
              iconName = 'search';
              break;

            case 'Collection':
              iconName = 'collections';
              break;

            case 'Profile':
              iconName = 'person-outline';
              break;

            default:
              iconName = 'home';
          }

          return (

            <MaterialIcons
              name={iconName}
              size={size}
              color={color}
            />

          );
        },

      })}

    >

      {/* HOME */}

      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />

      {/* WISHLIST */}

      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          tabBarLabel: 'Wishlist',
        }}
      />

      {/* SEARCH */}

      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
        }}
      />

      {/* COLLECTION */}

      <Tab.Screen
        name="Collection"
        component={CollectionScreen}
        options={{
          tabBarLabel: 'Collection',
        }}
      />

      {/* PROFILE */}

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />

    </Tab.Navigator>

  );
};

export default BottomTabNavigator;


// STYLES

const styles = StyleSheet.create({

  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F4E9',
  },

});





























// import React from 'react';
// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import MaterialIcons from '@react-native-vector-icons/material-icons';

// import HomeScreen from '../screen/BottomTabScreen.tsx/HomeScreen';
// import PrintScreen from '../screen/BottomTabScreen.tsx/PrintScreen';
// import ProfileScreen from '../screen/BottomTabScreen.tsx/ProfileScreen';
// import AboutScreen from '../screen/BottomTabScreen.tsx/AboutScreen';

// const Tab = createBottomTabNavigator();

// const BottomTabNavigator = () => {
//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: '#1760D5',
//         tabBarInactiveTintColor: '#333333',

//         tabBarStyle: {
//           height: 60,
//           paddingTop: 5,
//           paddingBottom: 7,
//           backgroundColor: '#FFFFFF',
//         },

//         tabBarLabelStyle: {
//           fontSize: 12,
//         },
//       }}>

//       <Tab.Screen
//         name="Home"
//         component={HomeScreen}
//         options={{
//           tabBarLabel: 'Search',
//           tabBarIcon: ({color, size}) => (
//             <MaterialIcons
//               name="search"
//               color={color}
//               size={size}
//             />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Print"
//         component={PrintScreen}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialIcons
//               name="print"
//               color={color}
//               size={size}
//             />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Profile"
//         component={ProfileScreen}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialIcons
//               name="person"
//               color={color}
//               size={size}
//             />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="About"
//         component={AboutScreen}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialIcons
//               name="info-outline"
//               color={color}
//               size={size}
//             />
//           ),
//         }}
//       />

//     </Tab.Navigator>
//   );
// };

// export default BottomTabNavigator;
