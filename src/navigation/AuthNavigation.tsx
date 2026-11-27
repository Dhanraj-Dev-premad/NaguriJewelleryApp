
import React, { useContext } from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screen/authScreen/LoginScreen';
import CreateAccountScreen from '../screen/authScreen/CreateAccountScreen';
import ForgotPasswordScreen from '../screen/authScreen/ForgotPasswordScreen';
import VerificationScreen from '../screen/authScreen/VerificationScreen';
import CreateNewPasswordScreen from '../screen/authScreen/CreateNewPasswordScreen';
import OnBoardingScreen from '../screen/Onbording/OnBoardingScreen';

import { AuthContext } from '../context/AuthContext';

const Auth = createNativeStackNavigator();

const AuthNavigation = () => {
  const { initialRoute } = useContext(AuthContext);

  return (
    <Auth.Navigator
      initialRouteName={initialRoute || 'OnBoardingScreen'}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Auth.Screen
        name="OnBoardingScreen"
        component={OnBoardingScreen}
      />

      <Auth.Screen
        name="LoginScreen"
        component={LoginScreen}
      />

      <Auth.Screen
        name="CreateAccountScreen"
        component={CreateAccountScreen}
      />

      <Auth.Screen
        name="ForgotPasswordScreen"
        component={ForgotPasswordScreen}
      />

      <Auth.Screen
        name="VerificationScreen"
        component={VerificationScreen}
      />

      <Auth.Screen
        name="CreateNewPasswordScreen"
        component={CreateNewPasswordScreen}
      />

    </Auth.Navigator>
  );
};

export default AuthNavigation;







// import React, { useEffect, useState } from 'react';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import LoginScreen from '../screen/authScreen/LoginScreen';
// import CreateAccountScreen from '../screen/authScreen/CreateAccountScreen';
// import ForgotPasswordScreen from '../screen/authScreen/ForgotPasswordScreen';
// import VerificationScreen from '../screen/authScreen/VerificationScreen';
// import CreateNewPasswordScreen from '../screen/authScreen/CreateNewPasswordScreen';
// import { ActivityIndicator, View } from 'react-native';
// import OnBoardingScreen from '../screen/Onbording/OnBoardingScreen';

// const ONBOARDING_KEY = 'hasCompletedOnboarding';

// const Auth = createNativeStackNavigator();

// const AuthNavigation = () => {
//   // const [initialRoute, setInitialRoute] = useState<string | null>(null);
//   // useEffect(() => {
//   //   const checkOnboarding = async () => {
//   //     try {
//   //       const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
//   //       console.log('[ONBOARDING STATUS]:', completed);
//   //       setInitialRoute(completed === 'true' ? 'LoginScreen' : 'OnBoardingScreen');
//   //     } catch (error) {
//   //       console.log('Could not read onboarding status:', error);
//   //       setInitialRoute('OnBoardingScreen');
//   //     }
//   //   };

//   //   checkOnboarding();
//   // }, []);

  
  
//   return (
//     <Auth.Navigator
     
//       screenOptions={{
//         headerShown: false,
//       }}>
          
//         <Auth.Screen
//          name="OnBoardingScreen" 
//          component={OnBoardingScreen} />


//       <Auth.Screen
//         name="LoginScreen"
//         component={LoginScreen}
//       />

//       <Auth.Screen
//         name="CreateAccountScreen"
//         component={CreateAccountScreen}
//       />

//       <Auth.Screen
//         name="ForgotPasswordScreen"
//         component={ForgotPasswordScreen}
//       />

//       <Auth.Screen
//         name="VerificationScreen"
//         component={VerificationScreen}
//       />

//       <Auth.Screen
//         name="CreateNewPasswordScreen"
//         component={CreateNewPasswordScreen}
//       />

//     </Auth.Navigator>
//   );
// };

// export default AuthNavigation;
