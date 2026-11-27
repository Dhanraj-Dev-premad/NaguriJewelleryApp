
import React, {useRef, useState} from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Keyboard,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import {
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';
import {
  verifyRegistrationOtp,
  resendRegistrationOtp,
  verifyForgotPasswordOtp,
  forgotPassword,
} from '../../services/authService';
import { parseApiError } from '../../api/axiosClient';

const VerificationScreen = ({navigation, route}: any) => {

  const {width, height} = useWindowDimensions();

  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef<any[]>([]);

  // Params passed via route navigation
  const mode = route?.params?.mode || 'forgot_password'; // 'registration' | 'forgot_password'
  const email = route?.params?.email || '';
  const mobileNumber = route?.params?.mobileNumber || route?.params?.mobile || '';

  // OTP INPUT HANDLING

  const handleOtpChange = (value: string, index: number) => {

    const digit = value.replace(/[^0-9]/g, '').slice(-1);

    const updatedOtp = [...otp];

    updatedOtp[index] = digit;

    setOtp(updatedOtp);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (digit && index === 3) {
      Keyboard.dismiss();
    }
  };

  // BACKSPACE HANDLING

  const handleKeyPress = (key: string, index: number) => {

    if (key === 'Backspace') {

      if (otp[index]) {

        const updatedOtp = [...otp];

        updatedOtp[index] = '';

        setOtp(updatedOtp);

      } else if (index > 0) {

        inputRefs.current[index - 1]?.focus();

      }
    }
  };

  // CONTINUE BUTTON

  const handleContinue = async () => {
    if (loading) return;

    const enteredOtp = otp.join('');

    if (enteredOtp.length !== 4) {

      Alert.alert(
        'Error',
        'Please enter the 4-digit verification code',
      );

      return;
    }

    Keyboard.dismiss();

    try {
      setLoading(true);

      if (mode === 'registration') {
        // API 2: Verify Registration OTP
        const response = await verifyRegistrationOtp({
          email: email,
          otp: enteredOtp,
        });

        const successMsg =
          response?.message || 'Email verified successfully. Please login.';

        Alert.alert('Success', successMsg, [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('LoginScreen');
            },
          },
        ]);
      } else {
        // API 6: Verify Forgot Password OTP
        const payload: {email?: string; mobileNumber?: string; otp: string} = {
          otp: enteredOtp,
        };
        if (email) {
          payload.email = email;
        } else if (mobileNumber) {
          payload.mobileNumber = mobileNumber;
        }

        const response = await verifyForgotPasswordOtp(payload);

        const resetToken = response?.data?.resetToken;
        if (!resetToken) {
          Alert.alert(
            'Error',
            'Reset token missing in response. Please try again.'
          );
          return;
        }

        // Pass resetToken securely to CreateNewPasswordScreen
        navigation.navigate('CreateNewPasswordScreen', {
          resetToken,
        });
      }
    } catch (error) {
      const errorMsg = parseApiError(error);
      Alert.alert('Verification Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP

  const handleResend = async () => {
    if (resending) return;

    setOtp(['', '', '', '']);

    inputRefs.current[0]?.focus();

    try {
      setResending(true);

      if (mode === 'registration') {
        // API 3: Resend Registration OTP
        const res = await resendRegistrationOtp({
          email: email,
        });

        Alert.alert(
          'OTP Sent',
          res?.message || 'A new verification code has been sent successfully.'
        );
      } else {
        // API 5: Re-trigger Forgot Password OTP
        const payload: {email?: string; mobileNumber?: string} = {};
        if (email) {
          payload.email = email;
        } else if (mobileNumber) {
          payload.mobileNumber = mobileNumber;
        }

        const res = await forgotPassword(payload);

        Alert.alert(
          'OTP Sent',
          res?.message || 'A new verification code has been sent successfully.'
        );
      }
    } catch (error) {
      const errorMsg = parseApiError(error);
      Alert.alert('Resend Failed', errorMsg);
    } finally {
      setResending(false);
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
        contentContainerStyle={[
          styles.scrollContainer,
          {
            minHeight: height,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >

        {/* HEADER WITH ELLIPSE */}

        <View
          style={[
            styles.imageContainer,
            {
              height: height * 0.42,
            },
          ]}
        >

          {/* ELLIPSE BACKGROUND IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/Ellipse.png')}
            style={styles.headerEllipse}
            resizeMode="cover"
          />

          {/* EXISTING VERIFICATION IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/EVC.png')}
            style={[
              styles.image,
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
            Enter Verification Code
          </Text>

          <Text style={styles.subHeading}>
            Enter The 4-Digit Verification Code
          </Text>

        </View>

        {/* OTP INPUT BOXES */}

        <View style={styles.otpContainer}>

          {otp.map((digit, index) => (

            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={styles.otpInput}
              value={digit}
              onChangeText={value =>
                handleOtpChange(value, index)
              }
              onKeyPress={({nativeEvent}) =>
                handleKeyPress(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
            />

          ))}

        </View>

        {/* RESEND OTP */}

        <View style={styles.resendContainer}>

          <Text style={styles.resendText}>
            If You Didn't Receive A Code!{' '}
          </Text>

          <TouchableOpacity
            onPress={handleResend}
            activeOpacity={0.7}
            disabled={resending}
          >

            <Text style={[styles.resendLink, resending && {opacity: 0.6}]}>
              {resending ? 'Sending...' : 'Resend'}
            </Text>

          </TouchableOpacity>

        </View>

        {/* CONTINUE BUTTON */}

        <View style={styles.bottomContainer}>

          <TouchableOpacity
            style={[styles.continueButton, loading && {opacity: 0.7}]}
            activeOpacity={0.8}
            onPress={handleContinue}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>
                Continue
              </Text>
            )}

          </TouchableOpacity>

        </View>

      </KeyboardAwareScrollView>

    </View>
  );
};

export default VerificationScreen;


// STYLES

const styles = StyleSheet.create({

  // MAIN CONTAINER

  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F4E9',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 10,
    paddingBottom: 15,
  },

  // IMAGE HEADER

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',

    position: 'relative',
    overflow: 'hidden',

    marginHorizontal: -10,
    width: undefined,
  },

  // GOLDEN ELLIPSE

  headerEllipse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },

  // ILLUSTRATION

  image: {
    marginTop: 55,
    zIndex: 1,
  },

  // HEADING

  headingContainer: {
    alignItems: 'center',
    marginTop: 27,
    marginBottom: 0,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'center',
  },

  subHeading: {
    fontSize: 14,
    fontWeight: '400',
    color: '#222222',
    marginTop: 6,
    textAlign: 'center',
  },

  // OTP INPUT

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginTop: 25,
    gap: 35,
  },

  otpInput: {
    flex: 1,
    height: 50,

    backgroundColor: '#FFFFFF',

    borderWidth: 0,
    borderRadius: 7,

    fontSize: 16,
    color: '#111111',

    padding: 0,
  },

  // RESEND OTP

  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 28,
  },

  resendText: {
    fontSize: 14,
    color: '#222222',
  },

  resendLink: {
    fontSize: 14,
    color: '#B66A00',
    fontWeight: '700',
  },

  // BOTTOM BUTTON

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',

    marginTop: 30,
    paddingBottom: 0,
  },

  continueButton: {
    height: 55,

    backgroundColor: '#C88A0B',

    borderRadius: 25,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 13,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

});






























// import React, {useEffect, useRef, useState} from 'react';

// import {
//   View,
//   Text,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Alert,
//   Keyboard,
// } from 'react-native';

// const VerificationScreen = ({navigation, route}) => {
//   const [otp, setOtp] = useState(['', '', '', '']);

//   const inputRefs = useRef([]);

//   const email = route?.params?.email || '';

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       inputRefs.current[0]?.focus();
//     }, 300);

//     return () => clearTimeout(timer);
//   }, []);

//   const handleOtpChange = (value, index) => {
//     const digit = value.replace(/[^0-9]/g, '').slice(-1);

//     const updatedOtp = [...otp];
//     updatedOtp[index] = digit;

//     setOtp(updatedOtp);

//     if (digit && index < 3) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyPress = (key, index) => {
//     if (key === 'Backspace') {
//       if (otp[index]) {
//         const updatedOtp = [...otp];
//         updatedOtp[index] = '';
//         setOtp(updatedOtp);
//       } else if (index > 0) {
//         inputRefs.current[index - 1]?.focus();
//       }
//     }
//   };

//   const handleContinue = () => {
//     const enteredOtp = otp.join('');

//     if (enteredOtp.length !== 4) {
//       Alert.alert(
//         'Error',
//         'Please enter the 4-digit verification code',
//       );
//       return;
//     }

//     Keyboard.dismiss();

//     //api

//     navigation.navigate('CreateNewPasswordScreen', {
//       email: email,
//       otp: enteredOtp,
//     });
//   };

//   const handleResend = () => {
//     setOtp(['', '', '', '']);

//     inputRefs.current[0]?.focus();

//     // resend api

//     Alert.alert(
//       'OTP',
//       'A new verification code has been requested.',
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#FFFFFF"
//         barStyle="dark-content"
//       />

     
//       <View style={styles.imageContainer}>
//         <Image
//            source={require('../../assets/image/AuthImages/Verification.png')}
//           style={styles.image}
//           resizeMode="contain"
//         />
//       </View>

     
//       <View style={styles.headingContainer}>
//         <Text style={styles.heading}>
//           Enter Verification Code
//         </Text>

//         <Text style={styles.subHeading}>
//           Enter the 4-digit verification code
//         </Text>
//       </View>

     
//       <View style={styles.otpContainer}>
//         {otp.map((digit, index) => (
//           <TextInput
//             key={index}
//             ref={ref => {
//               inputRefs.current[index] = ref;
//             }}
//             style={styles.otpInput}
//             value={digit}
//             onChangeText={value =>
//               handleOtpChange(value, index)
//             }
//             onKeyPress={({nativeEvent}) =>
//               handleKeyPress(nativeEvent.key, index)
//             }
//             keyboardType="number-pad"
//             maxLength={1}
//             selectTextOnFocus
//             textAlign="center"
//           />
//         ))}
//       </View>

//       {/* RESEND OTP */}
//       <View style={styles.resendContainer}>
//         <Text style={styles.resendText}>
//           Didn't get a code?{' '}
//         </Text>

//         <TouchableOpacity onPress={handleResend}>
//           <Text style={styles.resendLink}>
//             Resend
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* CONTINUE BUTTON */}
//       <View style={styles.bottomContainer}>
//         <TouchableOpacity
//           style={styles.continueButton}
//           activeOpacity={0.8}
//           onPress={handleContinue}>

//           <Text style={styles.buttonText}>
//             Continue
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default VerificationScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: 24,
//   },

//   // ILLUSTRATION
//   imageContainer: {
//     alignItems: 'center',
//     marginTop: 140,
//     marginBottom: 25,
//   },

//   image: {
//     width: 200,
//     height: 200,
//   },

//   // HEADING
//   headingContainer: {
//     alignItems: 'center',
//     marginTop: 0,
//   },

//   heading: {
//     fontSize: 24,
//     fontWeight: '700',
//     color: '#172451',
//   },

//   subHeading: {
//     fontSize: 16,
//     color: '#858BA1',
//     marginTop: 10,
//   },

//   // OTP
//   otpContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 14,
//     paddingHorizontal:20
//   },

//   otpInput: {
//     width: 50,
//     height: 45,
//     borderWidth: 1,
//     borderColor: '#D9DDE8',
//     borderRadius: 3,
//     fontSize: 17,
//     color: '#111111',
//     padding: 0,
    
//   },

//   // RESEND
//   resendContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 17,
//   },

//   resendText: {
//     fontSize: 18,
//     color: '#777D96',
//   },

//   resendLink: {
//     fontSize: 18,
//     color: '#1556B5',
//     fontWeight: '700',
//   },

//   // BOTTOM BUTTON
//   bottomContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingBottom: 20,
//   },

//   continueButton: {
//     height: 55,
//     backgroundColor: '#0D91B0',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom:15
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '700',
//   },
// });
