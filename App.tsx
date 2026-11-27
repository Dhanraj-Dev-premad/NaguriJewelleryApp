
import React, {useEffect} from 'react';

import {
  Platform,
  StatusBar,
  PermissionsAndroid,
} from 'react-native';

import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';

import notifee, {
  AndroidImportance,
  EventType,
} from '@notifee/react-native';

import {
  getMessaging,
  getToken,
  onMessage,
} from '@react-native-firebase/messaging';

import {KeyboardProvider} from 'react-native-keyboard-controller';

import RootNavigation from './src/navigation/RootNavigation';
import {AuthProvider} from './src/context/AuthContext';

const App = () => {

  // 1. Request Permission and Get FCM Token
  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        if (Platform.OS === 'ios') {
          await getMessaging().requestPermission();
        p}

        if (Platform.OS === 'android' && Number(Platform.Version) >= 33) {
          const permission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          );

          if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
            console.log('Notification permission denied');
            return;
          }
        }

        const token = await getToken(getMessaging());

        console.log('FCM Token:', token);

      } catch (error) {
        console.log('Notification setup error:', error);
      }
    };

    initializeNotifications();
  }, []);

  // 2. Handle Foreground Notifications
  useEffect(() => {
    const unsubscribe = onMessage(
      getMessaging(),
      async remoteMessage => {
        try {
          const channelId = await notifee.createChannel({
            id: 'default',
            name: 'Default',
            importance: AndroidImportance.HIGH,
          });

          await notifee.displayNotification({
            title: remoteMessage.notification?.title ?? 'New message',
            body: remoteMessage.notification?.body ?? 'You received a message',

            android: {
              channelId,
              pressAction: {
                id: 'default',
              },
            },
          });

        } catch (error) {
          console.log('Could not display notification:', error);
        }
      },
    );

    return unsubscribe;
  }, []);

  // 3. Handle Foreground Notification Press
  useEffect(() => {
    return notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS) {
        console.log('Notification pressed:', detail.notification);
      }
    });
  }, []);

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

export default App ;








// import React, { useEffect } from 'react';

// import {Platform, StatusBar} from 'react-native';

// import {SafeAreaProvider} from 'react-native-safe-area-context';

// import {NavigationContainer} from '@react-navigation/native';
// import notifee, {

// } from '@notifee/react-native';

// import {
//   KeyboardProvider,
// } from 'react-native-keyboard-controller';

// import RootNavigation from './src/navigation/RootNavigation';

// import {AuthProvider} from './src/context/AuthContext';



// const App = () => {

//    useEffect(() => {
//     const requestNotificationPermission = async () => {
//       try {
//         if (Platform.OS === 'android') {
//           await notifee.requestPermission();
//         }

//         console.log('Notification permission requested');
//       } catch (error) {
//         console.log('Notification permission error:', error);
//       }
//     };

//     requestNotificationPermission();
//   }, []);

//   return (
//     <SafeAreaProvider>
//       <KeyboardProvider>
//         <AuthProvider>
//           <NavigationContainer>
//             <StatusBar
//               translucent
//               backgroundColor="transparent"
//               barStyle="light-content"
//             />
//             {/* <SplashScreen/> */}
           
//             <RootNavigation />
//           </NavigationContainer>
//         </AuthProvider>
//       </KeyboardProvider>
//     </SafeAreaProvider>
//   );
// };

// export default App;








