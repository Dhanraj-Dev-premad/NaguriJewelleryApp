
import React, { useContext } from 'react';
import {NavigationContainer} from '@react-navigation/native';

import StackNavigation from './StackNavigation';
import { AuthContext } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';
import AuthNavigation from './AuthNavigation';

const RootNavigation = () => {
 




  const {isLoggedIn, loading} = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    
    

    

     isLoggedIn ? <StackNavigation/> : <AuthNavigation/>
    
  );
};

export default RootNavigation;

