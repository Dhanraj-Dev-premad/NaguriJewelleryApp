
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
} from 'react-native';

import {
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';

import MaterialIcons from '@react-native-vector-icons/material-icons';

import {AuthContext} from '../../context/AuthContext';

const LoginScreen = ({navigation}: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const {login}: any = useContext(AuthContext);

  // LOGIN FUNCTION
  const handleLogin = async () => {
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
      await login(trimmedEmail, password);

      Alert.alert('Success', 'Login successful!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.getParent()?.replace('BottomTabNavigator');
          },
        },
      ]);
    } catch (error) {
      console.log('Login Screen Error:', error);

      Alert.alert(
        'Error',
        'Something went wrong while logging in.',
      );
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <KeyboardAwareScrollView
        style={styles.keyboardContainer}
        contentContainerStyle={styles.scrollContainer}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/image/AuthImages/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* LOGIN CARD */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            Login
          </Text>

          <Text style={styles.subHeading}>
            Please sign in to continue.
          </Text>

          {/* EMAIL */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Your Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Your Email"
              placeholderTextColor="#777777"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />
          </View>

          {/* PASSWORD */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Password
            </Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter Password"
                placeholderTextColor="#777777"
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
                onPress={() => setShowPassword(prev => !prev)}
                activeOpacity={0.7}
              >
                <MaterialIcons
                  name={
                    showPassword
                      ? 'visibility'
                      : 'visibility-off'
                  }
                  size={21}
                  color="#14234D"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* FORGOT PASSWORD */}
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() =>
              navigation.navigate('ForgotPasswordScreen')
            }
          >
            <Text style={styles.forgotText}>
              Forgot Password
            </Text>
          </TouchableOpacity>

          {/* LOGIN BUTTON */}
          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.8}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>
              Login
            </Text>
          </TouchableOpacity>
        </View>

        {/* SIGN UP SECTION */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>
            Don't have an account?{' '}
          </Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('CreateAccountScreen')
            }
          >
            <Text style={styles.signupLink}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>

      </KeyboardAwareScrollView>
    </View>
  );
};

export default LoginScreen;

// STYLES
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 21,
    paddingBottom: 15,
  },

  // LOGO
  logoContainer: {
    alignItems: 'center',
    marginTop: 100,
    marginBottom: 105,
  },

  logoImage: {
    width: 350,
    height: 130,
  },

  // LOGIN CARD
  card: {
    backgroundColor: '#0D214B',
    borderRadius: 17,
    paddingHorizontal: 17,
    paddingTop: 24,
    paddingBottom: 32,
    width: '100%',
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },

  subHeading: {
    color: '#D5DCEB',
    fontSize: 20,
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 24,
  },

  inputGroup: {
    marginBottom: 10,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
  },

  input: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    paddingHorizontal: 17,
    fontSize: 16,
    color: '#222222',
    marginBottom: 15,
  },

  // PASSWORD
  passwordContainer: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 17,
    fontSize: 16,
    color: '#222222',
  },

  eyeButton: {
    height: '100%',
    paddingHorizontal: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // FORGOT PASSWORD
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: 0,
    marginBottom: 27,
  },

  forgotText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  // LOGIN BUTTON
  loginButton: {
    height: 55,
    backgroundColor: '#0D91B0',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  // SIGNUP
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 70,
  },

  signupText: {
    color: '#111111',
    fontSize: 18,
  },

  signupLink: {
    color: '#0D214B',
    fontSize: 18,
    fontWeight: '800',
  },
});
















// import React, {useState, useContext} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   StatusBar,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Image,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';

// import {AuthContext} from '../../context/AuthContext';

// const LoginScreen = ({navigation}: any) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   // Get login function from AuthContext
//   const {login}: any = useContext(AuthContext);

//   const handleLogin = async () => {
//     const trimmedEmail = email.trim();

//     if (!trimmedEmail || !password.trim()) {
//       Alert.alert('Error', 'Please enter email and password');
//       return;
//     }

//     const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



//     if (!emailCheck.test(trimmedEmail)) {
//       Alert.alert('Error', 'Please enter a valid email address');
//       return;
//     }

//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters long',
//       );
//       return;
//     }

//     try {
//       // Call AuthContext login function
//       await login(trimmedEmail, password);

//       Alert.alert(
//         'Success',
//         'Login successful!',
//         [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.getParent()?.replace('BottomTabNavigator');
//             },
//           },
//         ],
//       );
//     } catch (error) {
//       console.log('Login Screen Error:', error);

//       Alert.alert(
//         'Error',
//         'Something went wrong while logging in.',
//       );
//     }
//   };4



//   // const handleLLogin = async ()=>{
   
//   //   try {
//   //     setLoading(true)
//   //     const resonse = await axios.post('login', {
//   //       email: email , 
//   //       password: password
//   //     })

//   //     if(resonse?.username || resonse?.email){
//   //         console.log("Login successsfuully ");
//   //         createAsyncStorage.setItem('userr', JSON.stringify(resonse))

          
//   //     }else{
//   //       console.log("Failed to login",resonse);
        
//   //     }
//   //   } catch (error) {
//   //     console.log("Error to call login api", error);
      
      
//   //   }finally{
//   //     setLoading(false)
//   //   }

//   // }

//   return (
//     <View style={styles.mainContainer}>
//       <StatusBar
//         backgroundColor="#FFFFFF"
//         barStyle="dark-content"
//       />

//       <KeyboardAvoidingView
//         style={{flex: 1}}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

//         <ScrollView
//           contentContainerStyle={styles.scrollContainer}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}>

//           <View style={styles.logoContainer}>
//             <Image
//               source={require('../../assets/image/AuthImages/logo.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>

//           <View style={styles.card}>

//             <Text style={styles.heading}>
//               Login
//             </Text>

//             <Text style={styles.subHeading}>
//               Please sign in to continue.
//             </Text>

//             {/* EMAIL */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.label}>
//                 Your Email
//               </Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter Your Email"
//                 placeholderTextColor="#777777"
//                 value={email}
//                 onChangeText={setEmail}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 autoCorrect={false}
//               />
//             </View>

//             {/* PASSWORD */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.label}>
//                 Password
//               </Text>

//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   style={styles.passwordInput}
//                   placeholder="Enter Password"
//                   placeholderTextColor="#777777"
//                   value={password}
//                   onChangeText={setPassword}
//                   secureTextEntry={!showPassword}
//                   autoCapitalize="none"
//                 />

//                 <TouchableOpacity
//                   style={styles.eyeButton}
//                   onPress={() => setShowPassword(!showPassword)}
//                   activeOpacity={0.7}>

//                   <MaterialIcons
//                     name={
//                       showPassword
//                         ? 'visibility'
//                         : 'visibility-off'
//                     }
//                     size={21}
//                     color="#14234D"
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {/* FORGOT PASSWORD */}
//             <TouchableOpacity
//               style={styles.forgotContainer}
//               onPress={() =>
//                 navigation.navigate('ForgotPasswordScreen')
//               }>

//               <Text style={styles.forgotText}>
//                 Forgot Password
//               </Text>
//             </TouchableOpacity>

//             {/* LOGIN BUTTON */}
//             <TouchableOpacity
//               style={styles.loginButton}
//               activeOpacity={0.8}
//               onPress={handleLogin}>

//               <Text style={styles.buttonText}>
//                 Login
//               </Text>
//             </TouchableOpacity>

//           </View>

//           {/* SIGN UP SECTION */}
//           <View style={styles.signupContainer}>
//             <Text style={styles.signupText}>
//               Don't have an account?{' '}
//             </Text>

//             <TouchableOpacity
//               onPress={() =>
//                 navigation.navigate('CreateAccountScreen')
//               }>

//               <Text style={styles.signupLink}>
//                 Sign up
//               </Text>
//             </TouchableOpacity>
//           </View>

//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({

//   mainContainer: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 21,
//     paddingBottom: 15,
//   },

//   // LOGO
//   logoContainer: {
//     alignItems: 'center',
//     marginTop: 100,
//     marginBottom: 105,
//   },

//   logoImage: {
//     width: 350,
//     height: 130,
//   },

//   card: {
//     backgroundColor: '#0D214B',
//     borderRadius: 17,
//     paddingHorizontal: 17,
//     paddingTop: 24,
//     paddingBottom: 32,
//     width: '100%',
//   },

//   heading: {
//     color: '#FFFFFF',
//     fontSize: 24,
//     fontWeight: '700',
//     textAlign: 'center',
//   },

//   subHeading: {
//     color: '#D5DCEB',
//     fontSize: 20,
//     textAlign: 'center',
//     marginTop: 5,
//     marginBottom: 24,
//   },

//   inputGroup: {
//     marginBottom: 10,
//   },

//   label: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '500',
//     marginBottom: 10,
//   },

//   input: {
//     height: 55,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 4,
//     paddingHorizontal: 17,
//     fontSize: 16,
//     color: '#222222',
//     marginBottom: 15,
//   },

//   passwordContainer: {
//     height: 55,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 4,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: 17,
//     fontSize: 16,
//     color: '#222222',
//   },

//   eyeButton: {
//     height: '100%',
//     paddingHorizontal: 13,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // FORGOT PASSWORD
//   forgotContainer: {
//     alignItems: 'flex-end',
//     marginTop: 0,
//     marginBottom: 27,
//   },

//   forgotText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },

//   loginButton: {
//     height: 55,
//     backgroundColor: '#0D91B0',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '700',
//   },

//   signupContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 70,
//   },

//   signupText: {
//     color: '#111111',
//     fontSize: 18,
//   },

//   signupLink: {
//     color: '#0D214B',
//     fontSize: 18,
//     fontWeight: '800',
//   },

// });













