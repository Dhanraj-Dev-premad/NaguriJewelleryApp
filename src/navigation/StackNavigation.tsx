
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AuthNavigation from './AuthNavigation';
import BottomTabNavigator from './BottomTabNavigator';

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

    </Stack.Navigator>
  );
};

export default StackNavigation;
