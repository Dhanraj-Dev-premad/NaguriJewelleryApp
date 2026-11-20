
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import HomeScreen from '../screen/BottomTabScreen.tsx/HomeScreen';
import PrintScreen from '../screen/BottomTabScreen.tsx/PrintScreen';
import ProfileScreen from '../screen/BottomTabScreen.tsx/ProfileScreen';
import AboutScreen from '../screen/BottomTabScreen.tsx/AboutScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: '#1760D5',
        tabBarInactiveTintColor: '#333333',

        tabBarStyle: {
          height: 60,
          paddingTop: 5,
          paddingBottom: 7,
          backgroundColor: '#FFFFFF',
        },

        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}>

      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({color, size}) => (
            <MaterialIcons
              name="search"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Print"
        component={PrintScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialIcons
              name="print"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialIcons
              name="person"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialIcons
              name="info-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
