
import React from 'react';

import {StatusBar} from 'react-native';

import {SafeAreaProvider} from 'react-native-safe-area-context';

import {NavigationContainer} from '@react-navigation/native';

import {
  KeyboardProvider,
} from 'react-native-keyboard-controller';

import RootNavigation from './src/navigation/RootNavigation';

import {AuthProvider} from './src/context/AuthContext';

const App = () => {
  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <AuthProvider>
          <NavigationContainer>
            <StatusBar
              translucent
              backgroundColor="transparent"
              barStyle="light-content"
            />

            <RootNavigation />
          </NavigationContainer>
        </AuthProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
};

export default App;
