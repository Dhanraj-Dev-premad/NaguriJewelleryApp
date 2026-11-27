
import React, { useContext, useEffect, useState } from 'react';

import { AuthContext } from '../context/AuthContext';

import StackNavigation from './StackNavigation';
import AuthNavigation from './AuthNavigation';
import SplashScreen from '../screen/SplashScreen';

const RootNavigation = () => {
  const {
    initialRoute,
    isLoggedIn,
    loading,
  } = useContext(AuthContext);

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Wait until authentication and onboarding checks finish
  if (showSplash || loading || !initialRoute) {
    return <SplashScreen />;
  }

  // Logged-in user
  if (isLoggedIn) {
    return <StackNavigation />;
  }

  // Logged-out user
  return <AuthNavigation />;
};

export default RootNavigation;













// import React, { useContext, useEffect, useState } from 'react';
// import { NavigationContainer } from '@react-navigation/native';

// import StackNavigation from './StackNavigation';
// import { AuthContext } from '../context/AuthContext';
// import { ActivityIndicator, View } from 'react-native';
// import AuthNavigation from './AuthNavigation';
// import SplashScreen from '../screen/SplashScreen';

// const RootNavigation = () => {

//   const {initialRoute}=useContext(AuthContext);


//   const { isLoggedIn, loading } = useContext(AuthContext);
  


//   const [showSplash, setShowSplash] = useState(true)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowSplash(false)
   
//       //   navigation.navigate('LoginScreen' as never);
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);




//   if (showSplash || loading ||!initialRoute ) {
//     return <SplashScreen />
//   }



//   // if (loading) {
//   //   return (
//   //     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//   //       <ActivityIndicator size="large" />
//   //     </View>
//   //   );
//   // }

//   return (





//     isLoggedIn ? <StackNavigation /> : <AuthNavigation />

//   );
// };

// export default RootNavigation;

