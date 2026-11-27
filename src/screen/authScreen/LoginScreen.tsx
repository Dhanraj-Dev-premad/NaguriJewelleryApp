
import React, {useState, useContext} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Image,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import {
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';

import MaterialIcons from '@react-native-vector-icons/material-icons';

import notifee, {
  AndroidImportance,
} from '@notifee/react-native';

import {AuthContext} from '../../context/AuthContext';
import {loginUser} from '../../services/authService';
import {parseApiError} from '../../api/axiosClient';

const LoginScreen = ({navigation}: any) => {
  const {width, height} = useWindowDimensions();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {login} = useContext(AuthContext);

 
  const showLoginNotification = async () => {
    try {
      
    

     
      const channelId = await notifee.createChannel({
        id: 'login_success_channel',
        name: 'Login Notifications',
        importance: AndroidImportance.HIGH,
      });

      
      await notifee.displayNotification({
        title: 'Login Successful',
        body: 'Welcome! You have successfully logged in.',
        android: {
          channelId,
          smallIcon: 'ic_launcher',
          pressAction: {
            id: 'default',
          },
        },
      });

      console.log('Login notification displayed successfully');
    } catch (error) {
      console.log('Login notification error:', error);
    }
  };

  // LOGIN FUNCTION
  const handleLogin = async () => {
    if (loading) return;

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password.trim()) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    // EMAIL VALIDATION
    const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailCheck.test(trimmedEmail)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {
      Alert.alert(
        'Error',
        'Password must be at least 6 characters long',
      );
      return;
    }

    try {
      setLoading(true);

      // LOGIN API
      const response = await loginUser({
        email: trimmedEmail,
        password: password,
      });

      // SHOW NOTIFICATION AFTER SUCCESSFUL API LOGIN
      await showLoginNotification();

      const msg = response?.message || 'Login successful!';

      Alert.alert('Success', msg, [
        {
          text: 'OK',
          onPress: async () => {
            if (login) {
              await login(trimmedEmail, password);
            }
          },
        },
      ]);
    } catch (error) {
      const errorMsg = parseApiError(error);

  
      if (
        errorMsg.toLowerCase().includes('verify your email') ||
        errorMsg.toLowerCase().includes('not verified')
      ) {
        Alert.alert(
          'Account Not Verified',
          errorMsg,
          [
            {
              text: 'Verify Now',
              onPress: () => {
                navigation.navigate('VerificationScreen', {
                  mode: 'registration',
                  email: trimmedEmail,
                });
              },
            },
            {
              text: 'Cancel',
              style: 'cancel',
            },
          ],
        );
      } else {
        Alert.alert('Login Failed', errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar
        backgroundColor="#F8F4E9"
        barStyle="dark-content"
      />

      <KeyboardAwareScrollView
        style={styles.keyboardContainer}
        contentContainerStyle={styles.scrollContainer}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
       
        <View
          style={[
            styles.logoContainer,
            {
              height: height * 0.37,
            },
          ]}
        >
          
          <Image
            source={require('../../assets/image/AuthImages/Ellipse.png')}
            style={styles.logoEllipse}
            resizeMode="cover"
          />

         
          <Image
            source={require('../../assets/image/AuthImages/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.padding}>
      
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>
              Login
            </Text>

            <Text style={styles.subHeading}>
              Please Sign In To Continue
            </Text>
          </View>

        
          <View style={styles.formContainer}>
            {/* EMAIL */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Your Email Address"
                placeholderTextColor="#999999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
            </View>

          
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Password
              </Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter Password"
                  placeholderTextColor="#999999"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowPassword(prev => !prev)
                  }
                  activeOpacity={0.7}
                >
                  <MaterialIcons
                    name={
                      showPassword
                        ? 'visibility'
                        : 'visibility-off'
                    }
                    size={19}
                    color="#333333"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

    
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() =>
              navigation.navigate('ForgotPasswordScreen')
            }
          >
            <Text style={styles.forgotText}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          
          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && {opacity: 0.7},
            ]}
            activeOpacity={0.8}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator
                color="#FFFFFF"
                size="small"
              />
            ) : (
              <Text style={styles.buttonText}>
                Sign In
              </Text>
            )}
          </TouchableOpacity>

     
          <View style={styles.socialSection}>
            <View style={styles.divider} />

            <Text style={styles.orText}>
              Or Login With
            </Text>

            <View style={styles.divider} />
          </View>

        
          <View style={styles.socialButtons}>
            {/* APPLE */}
            <TouchableOpacity
              style={styles.appleButton}
              activeOpacity={0.8}
            >
              <Image
               source={require('../../assets/image/AuthImages/Alogo.png')}
               style={styles.AlogoImage}
               resizeMode="contain"
               />

              <Text style={styles.socialButtonText}>
                Apple
              </Text>
            </TouchableOpacity>

           
            <TouchableOpacity
              style={styles.googleButton}
              activeOpacity={0.8}
            >
              <View style={{marginLeft:5,height:35, width:35, backgroundColor:'white', borderRadius:999,justifyContent:'center',alignItems:'center' }}>
                 <Image
               source={require('../../assets/image/AuthImages/google.png')}
               style={styles.GlogoImage}
               //resizeMode="contain"
               />


              </View>

           
             
             

              <Text style={styles.socialButtonText}>
                Google
              </Text>
            </TouchableOpacity>
          </View>

          
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CreateAccountScreen')
              }
            >
              <Text style={styles.signupLink}>
                Signup
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default LoginScreen;


const styles = StyleSheet.create({
  
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F4E9',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 12,
  },

  padding: {
    paddingHorizontal: 20,
  },


  logoContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    marginHorizontal: -12,
    alignSelf: 'center',
  },

  
  logoEllipse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },

  // LOGO IMAGE
  logoImage: {
    width: 230,
    height: 185,
    zIndex: 1,
  },

  // HEADING
  headingContainer: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 14,
  },

  heading: {
    color: '#000000',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },

  subHeading: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 7,
    textAlign: 'center',
  },

  // FORM
  formContainer: {
    width: '100%',
  },

  inputGroup: {
    marginBottom: 8,
  },

  label: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  input: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 13,
    fontSize: 16,
    color: '#222222',
  },

  // PASSWORD
  passwordContainer: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 13,
    fontSize: 16,
    color: '#222222',
  },

  eyeButton: {
    height: '100%',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // FORGOT PASSWORD
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: 0,
    marginBottom: 20,
  },

  forgotText: {
    color: '#333333',
    fontSize: 16,
    fontWeight: '400',
  },

  // SIGN IN BUTTON
  loginButton: {
    height: 55,
    backgroundColor: '#C88A0B',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // SOCIAL DIVIDER
  socialSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 23,
    marginBottom: 26,
    paddingHorizontal: 2,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E1DCCF',
  },

  orText: {
    color: '#222222',
    fontSize: 14,
    marginHorizontal: 15,
  },

  // SOCIAL BUTTONS
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  appleButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#000000',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  AlogoImage:{
    position:'absolute',
    left:2

  },

  googleButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#5122A3',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  GlogoImage:{
    // position:'absolute',
    // right:-100,
    height:25,
    width:25,
    

  },

  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginLeft:40
  },

  googleIconContainer: {
    width: 19,
    height: 19,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  googleIcon: {
    color: '#4285F4',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // SIGNUP
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },

  signupText: {
    color: '#333333',
    fontSize: 14,
  },

  signupLink: {
    color: '#B66A00',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 3,
  },
});





























// import React, {useState, useContext} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Alert,
//   Image,
//   ActivityIndicator,
//   useWindowDimensions,
// } from 'react-native';

// import {
//   KeyboardAwareScrollView,
// } from 'react-native-keyboard-controller';

// import MaterialIcons from '@react-native-vector-icons/material-icons';
// import { AuthContext } from '../../context/AuthContext';
// import { loginUser } from '../../services/authService';
// import { parseApiError } from '../../api/axiosClient';

// const LoginScreen = ({navigation}: any) => {

//   const {width, height} = useWindowDimensions();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const {login} = useContext(AuthContext);

//   // LOGIN FUNCTION

//   const handleLogin = async () => {
//     if (loading) return;

//     const trimmedEmail = email.trim();

//     if (!trimmedEmail || !password.trim()) {
//       Alert.alert('Error', 'Please enter email and password');
//       return;
//     }

//     // EMAIL VALIDATION

//     const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailCheck.test(trimmedEmail)) {
//       Alert.alert('Error', 'Please enter a valid email address');
//       return;
//     }

//     // PASSWORD VALIDATION

//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters long',
//       );
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await loginUser({
//         email: trimmedEmail,
//         password: password,
//       });

//       // Successful login response has not been captured.
//       // Do not assume accessToken, refreshToken, user object or token storage until confirmed.
//       const msg = response?.message || 'Login successful!';

//       Alert.alert('Success', msg, [
//         {
//           text: 'OK',
//           onPress: async () => {
//             if (login) {
//               await login(trimmedEmail, password);
//             }
//           },
//         },
//       ]);

//     } catch (error) {
//       const errorMsg = parseApiError(error);

//       // Handle unverified account specifically if returned
//       if (errorMsg.toLowerCase().includes('verify your email') || errorMsg.toLowerCase().includes('not verified')) {
//         Alert.alert(
//           'Account Not Verified',
//           errorMsg,
//           [
//             {
//               text: 'Verify Now',
//               onPress: () => {
//                 navigation.navigate('VerificationScreen', {
//                   mode: 'registration',
//                   email: trimmedEmail,
//                 });
//               },
//             },
//             {
//               text: 'Cancel',
//               style: 'cancel',
//             },
//           ]
//         );
//       } else {
//         Alert.alert('Login Failed', errorMsg);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (

//     <View style={styles.mainContainer}>

//       <StatusBar
//         backgroundColor="#F8F4E9"
//         barStyle="dark-content"
//       />

//       <KeyboardAwareScrollView
//         style={styles.keyboardContainer}
//         contentContainerStyle={styles.scrollContainer}
//         bottomOffset={20}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >

//         {/* LOGO HEADER WITH ELLIPSE */}

//         <View
//           style={[
//             styles.logoContainer,
//             {
//               height: height * 0.37,
//             },
//           ]}
//         >

//           {/* ELLIPSE BACKGROUND IMAGE */}

//           <Image
//             source={require('../../assets/image/AuthImages/Ellipse.png')}
//             style={styles.logoEllipse}
//             resizeMode="cover"
//           />

//           {/* EXISTING LOGO IMAGE */}

//           <Image
//             source={require('../../assets/image/AuthImages/logo.png')}
//             style={styles.logoImage}
//             resizeMode="contain"
//           />

//         </View>


//         <View style={styles.padding}>

        
       

        

//         {/* LOGIN HEADING */}

//         <View style={styles.headingContainer}>

//           <Text style={styles.heading}>
//             Login
//           </Text>

//           <Text style={styles.subHeading}>
//             Please Sign In To Continue
//           </Text>

//         </View>

//         {/* LOGIN FORM */}

//         <View style={styles.formContainer}>

//           {/* EMAIL */}

//           <View style={styles.inputGroup}>

//             <Text style={styles.label}>
//               Email
//             </Text>

//             <TextInput
//               style={styles.input}
//               placeholder="Enter Your Email Address"
//               placeholderTextColor="#999999"
//               value={email}
//               onChangeText={setEmail}
//               keyboardType="email-address"
//               autoCapitalize="none"
//               autoCorrect={false}
//               returnKeyType="next"
//             />

//           </View>

//           {/* PASSWORD */}

//           <View style={styles.inputGroup}>

//             <Text style={styles.label}>
//               Password
//             </Text>

//             <View style={styles.passwordContainer}>

//               <TextInput
//                 style={styles.passwordInput}
//                 placeholder="Enter Password"
//                 placeholderTextColor="#999999"
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//                 autoCorrect={false}
//                 returnKeyType="done"
//                 onSubmitEditing={handleLogin}
//               />

//               <TouchableOpacity
//                 style={styles.eyeButton}
//                 onPress={() => setShowPassword(prev => !prev)}
//                 activeOpacity={0.7}
//               >

//                 <MaterialIcons
//                   name={
//                     showPassword
//                       ? 'visibility'
//                       : 'visibility-off'
//                   }
//                   size={19}
//                   color="#333333"
//                 />

//               </TouchableOpacity>

//             </View>
//             </View>

//           </View>

//           {/* FORGOT PASSWORD */}

//           <TouchableOpacity
//             style={styles.forgotContainer}
//             onPress={() =>
//               navigation.navigate('ForgotPasswordScreen')
//             }
//           >

//             <Text style={styles.forgotText}>
//               Forgot Password?
//             </Text>

//           </TouchableOpacity>

//           {/* SIGN IN BUTTON */}

//           <TouchableOpacity
//             style={[styles.loginButton, loading && {opacity: 0.7}]}
//             activeOpacity={0.8}
//             onPress={handleLogin}
//             disabled={loading}
//           >

//             {loading ? (
//               <ActivityIndicator color="#FFFFFF" size="small" />
//             ) : (
//               <Text style={styles.buttonText}>
//                 Sign In
//               </Text>
//             )}

//           </TouchableOpacity>

      

//         {/* OR LOGIN WITH */}

//         <View style={styles.socialSection}>

//           <View style={styles.divider} />

//           <Text style={styles.orText}>
//             Or Login With
//           </Text>

//           <View style={styles.divider} />

//         </View>

//         {/* SOCIAL LOGIN BUTTONS */}

//         <View style={styles.socialButtons}>

//           {/* APPLE */}

//           <TouchableOpacity
//             style={styles.appleButton}
//             activeOpacity={0.8}
//           >

//             <MaterialIcons
//               name="phone-iphone"
//               size={21}
//               color="#FFFFFF"
//             />

//             <Text style={styles.socialButtonText}>
//               Apple
//             </Text>

//           </TouchableOpacity>

//           {/* GOOGLE */}

//           <TouchableOpacity
//             style={styles.googleButton}
//             activeOpacity={0.8}
//           >

//             <View style={styles.googleIconContainer}>
//               <Text style={styles.googleIcon}>
//                 G
//               </Text>
//             </View>

//             <Text style={styles.socialButtonText}>
//               Google
//             </Text>

//           </TouchableOpacity>
          

//         </View>

//         {/* SIGNUP */}

//         <View style={styles.signupContainer}>

//           <Text style={styles.signupText}>
//             Don't have an account?
//           </Text>

//           <TouchableOpacity
//             onPress={() =>
//               navigation.navigate('CreateAccountScreen')
//             }
//           >

//             <Text style={styles.signupLink}>
//               Signup
//             </Text>

//           </TouchableOpacity>

//         </View>
//         </View>

//       </KeyboardAwareScrollView>

//     </View>
//   );
// };

// export default LoginScreen;


// // STYLES

// const styles = StyleSheet.create({

//   // MAIN BACKGROUND

//   mainContainer: {
//     flex: 1,
//     backgroundColor: '#F8F4E9',
//   },

//   keyboardContainer: {
//     flex: 1,
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     //paddingHorizontal: 12,
//     paddingBottom: 12,
//   },


//   padding:{
//     paddingHorizontal:20

//   },

//   // LOGO HEADER

//   logoContainer: {
//     width: '100%',

//     alignItems: 'center',
//     justifyContent: 'center',

//     position: 'relative',
//     overflow: 'hidden',

//     marginHorizontal: -12,
//     alignSelf: 'center',
//   },

//   // ELLIPSE ONLY BEHIND LOGO

//   logoEllipse: {
//     position: 'absolute',
//     width: '100%',
//     height: '100%',
//     top: 0,
//     left: 0,
//   },

//   // LOGO IMAGE

//   logoImage: {
//     width: 230,
//     height: 185,

//     zIndex: 1,
//   },

//   // HEADING

//   headingContainer: {
//     alignItems: 'center',
//     marginTop: 14,
//     marginBottom: 14,
//   },

//   heading: {
//     color: '#000000',
//     fontSize: 24,
//     fontWeight: '700',
//     textAlign: 'center',
//   },

//   subHeading: {
//     color: '#222222',
//     fontSize: 14,
//     fontWeight: '400',
//     marginTop: 7,
//     textAlign: 'center',
//   },

//   // FORM

//   formContainer: {
//     width: '100%',
//   },

//   inputGroup: {
//     marginBottom: 8,
//   },

//   label: {
//     color: '#000000',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 5,
//   },

//   input: {
//     height: 55,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 8,

//     paddingHorizontal: 13,

//     fontSize: 16,
//     color: '#222222',
//   },

//   // PASSWORD

//   passwordContainer: {
//     height: 55,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 8,

//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',

//     paddingHorizontal: 13,

//     fontSize: 16,
//     color: '#222222',
//   },

//   eyeButton: {
//     height: '100%',
//     paddingHorizontal: 12,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // FORGOT PASSWORD

//   forgotContainer: {
//     alignItems: 'flex-end',
//     marginTop: 0,
//     marginBottom: 20,
//   },

//   forgotText: {
//     color: '#333333',
//     fontSize: 16,
//     fontWeight: '400',
//   },

//   // SIGN IN BUTTON

//   loginButton: {
//     height: 55,

//     backgroundColor: '#C88A0B',

//     borderRadius: 20,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '700',
//   },

//   // SOCIAL DIVIDER

//   socialSection: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     marginTop: 23,
//     marginBottom: 26,

//     paddingHorizontal: 2,
//   },

//   divider: {
//     flex: 1,
//     height: 1,
//     backgroundColor: '#E1DCCF',
//   },

//   orText: {
//     color: '#222222',
//     fontSize: 14,
//     marginHorizontal: 15,
//   },

//   // SOCIAL BUTTONS

//   socialButtons: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 12,
//   },

//   appleButton: {
//     flex: 1,
//     height: 40,

//     backgroundColor: '#000000',

//     borderRadius: 20,

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-evenly',
//   },

//   googleButton: {
//     flex: 1,
//     height: 40,

//     backgroundColor: '#5122A3',

//     borderRadius: 20,

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-evenly',
//   },

//   socialButtonText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '500',
//   },

//   googleIconContainer: {
//     width: 19,
//     height: 19,

//     backgroundColor: '#FFFFFF',
//     borderRadius: 10,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   googleIcon: {
//     color: '#4285F4',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },

//   // SIGNUP

//   signupContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',

//     marginTop: 16,
//   },

//   signupText: {
//     color: '#333333',
//     fontSize: 14,
//   },

//   signupLink: {
//     color: '#B66A00',
//     fontSize: 14,
//     fontWeight: '700',
//     marginLeft: 3,
//   },

// });





















