
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AuthNavigation from './AuthNavigation';
import BottomTabNavigator from './BottomTabNavigator';
import SplashScreen from '../screen/SplashScreen';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="BottomTabNavigator"
      screenOptions={{
        headerShown: false,
      }}>

      {/* <Stack.Screen
        name="AuthNavigation"
        component={AuthNavigation}
      /> */}

      <Stack.Screen
        name="BottomTabNavigator"
        component={BottomTabNavigator}
      />

      <Stack.Screen
      name='SplashScreen'
      component={SplashScreen}
      />

    </Stack.Navigator>
  );
};

export default StackNavigation;
