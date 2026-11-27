
import React, {useState} from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import {
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';
import { forgotPassword } from '../../services/authService';
import { parseApiError } from '../../api/axiosClient';

const ForgotPasswordScreen = ({navigation}: any) => {

  const {width, height} = useWindowDimensions();

  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);

  // SEND BUTTON

  const handleSend = async () => {
    if (loading) return;

    const trimmed = inputVal.trim();

    if (!trimmed) {
      Alert.alert('Error', 'Please enter your mobile number or email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmail = emailRegex.test(trimmed);
    const isMobile = /^\d{10}$/.test(trimmed);

    if (!isEmail && !isMobile) {
      Alert.alert(
        'Invalid Input',
        'Please enter a valid 10-digit mobile number or valid email address',
      );
      return;
    }

    try {
      setLoading(true);

      const payload = isEmail
        ? { email: trimmed }
        : { mobileNumber: trimmed };

      const res = await forgotPassword(payload);

      const msg = res?.data?.message || res?.message || 'OTP sent successfully';

      Alert.alert('Success', msg, [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('VerificationScreen', {
              mode: 'forgot_password',
              email: isEmail ? trimmed : '',
              mobileNumber: isMobile ? trimmed : '',
            });
          },
        },
      ]);
    } catch (error) {
      const errorMsg = parseApiError(error);
      Alert.alert('Request Failed', errorMsg);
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
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >

        {/* HEADER WITH ELLIPSE */}

        <View
          style={[
            styles.imageContainer,
            {
              height: height * 0.43,
            },
          ]}
        >

          {/* ELLIPSE BACKGROUND IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/Ellipse.png')}
            style={styles.headerEllipse}
            resizeMode="cover"
          />

          {/* EXISTING ILLUSTRATION */}

          <Image
            source={require('../../assets/image/AuthImages/FP.png')}
            style={[
              styles.illustration,
              {
                width: width * 0.65,
                height: height * 0.26,
              },
            ]}
            resizeMode="contain"
          />

        </View>

        {/* HEADING */}

        <View style={styles.headingContainer}>

          <Text style={styles.heading}>
            Forgot Your Password
          </Text>

        </View>

        {/* MOBILE NUMBER / EMAIL INPUT */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Mobile Number or Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Your Number or Email"
            placeholderTextColor="#999999"
            value={inputVal}
            onChangeText={setInputVal}
            keyboardType="default"
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={handleSend}
          />

        </View>

        {/* SEND BUTTON */}

        <View style={styles.bottomContainer}>

          <TouchableOpacity
            style={[styles.sendButton, loading && {opacity: 0.7}]}
            activeOpacity={0.8}
            onPress={handleSend}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>
                Send
              </Text>
            )}

          </TouchableOpacity>

        </View>

      </KeyboardAwareScrollView>

    </View>
  );
};

export default ForgotPasswordScreen;


// STYLES

const styles = StyleSheet.create({

  // MAIN BACKGROUND

  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F4E9',
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 17,
    paddingBottom: 15,
  },

  // HEADER

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',

    position: 'relative',
    overflow: 'hidden',

    marginHorizontal: -17,
    width: undefined,
  },

  // ELLIPSE ONLY BEHIND IMAGE

  headerEllipse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },

  // ILLUSTRATION

  illustration: {
    marginTop: 65,
    zIndex: 1,
  },

  // HEADING

  headingContainer: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 17,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'center',
  },

  // INPUT

  inputContainer: {
    width: '100%',
    marginBottom: 15,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 6,
  },

  input: {
    height: 55,

    backgroundColor: '#FFFFFF',

    borderRadius: 9,

    paddingHorizontal: 15,

    fontSize: 16,
    color: '#222222',

    borderWidth: 0,
  },

  // SEND BUTTON

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 25,
    paddingBottom: 1,
  },

  sendButton: {
    height: 55,

    backgroundColor: '#C88A0B',

    borderRadius: 25,

    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

});























// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Alert,
//   KeyboardAvoidingView,
//   ScrollView,
//   Platform,
// } from 'react-native';

// const ForgotPasswordScreen = ({navigation}) => {
//   const [email, setEmail] = useState('');

//   const handleSend = () => {
//     const trimmedEmail = email.trim();

//     if (!trimmedEmail) {
//       Alert.alert('Error', 'Please enter your email');
//       return;
//     }

    
//     const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailCheck.test(trimmedEmail)) {
//       Alert.alert(
//         'Invalid Email',
//         'Please enter a valid email address',
//       );
//       return;
//     }

//     //api

//     navigation.navigate('VerificationScreen', {
//       email: trimmedEmail,
//     });
//   };

//   return (
//     <View style={styles.container}>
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

        
//           <View style={styles.imageContainer}>
//             <Image
//                source={require('../../assets/image/AuthImages/login.png')}
//               style={styles.illustration}
//               resizeMode="contain"
//             />
//           </View>

//           {/* HEADING */}
//           <Text style={styles.heading}>
//             Forgot Your Password
//           </Text>

//           {/* EMAIL INPUT */}
//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>
//               Your Email
//             </Text>

//             <TextInput
//               style={styles.input}
//               placeholder="Enter Your Email"
//               placeholderTextColor="#777777"
//               value={email}
//               onChangeText={setEmail}
//               keyboardType="email-address"
//               autoCapitalize="none"
//               autoCorrect={false}
//             />
//           </View>

//           {/* SEND BUTTON */}
//           <View style={styles.bottomContainer}>
//             <TouchableOpacity
//               style={styles.sendButton}
//               activeOpacity={0.8}
//               onPress={handleSend}>

//               <Text style={styles.buttonText}>
//                 Send
//               </Text>
//             </TouchableOpacity>
//           </View>

//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// export default ForgotPasswordScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: 17,
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     paddingBottom: 20,
//   },

//   // ILLUSTRATION
//   imageContainer: {
//     alignItems: 'center',
//     marginTop: 125,
//     marginBottom: 35,
//   },

//   illustration: {
//     width: 210,
//     height: 210,
//   },

//   // HEADING
//   heading: {
//     fontSize: 24,
//     fontWeight: '700',
//     color: '#292D60',
//     textAlign: 'center',
//     marginBottom: 29,
//   },

//   // INPUT
//   inputContainer: {
//     marginHorizontal: 10,
//   },

//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#252951',
//     marginBottom: 6,
//   },

//   input: {
//     height: 55,
//     borderWidth: 1,
//     borderColor: '#D4D8E3',
//     borderRadius: 4,
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: '#222222',
//   },

//   // BUTTON
//   bottomContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingBottom: 6,
//     marginTop: 30,
//   },

//   sendButton: {
//     height: 55,
//     backgroundColor: '#0D91B0',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal:10,
//     marginBottom:15
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '700',

//   },
// });
