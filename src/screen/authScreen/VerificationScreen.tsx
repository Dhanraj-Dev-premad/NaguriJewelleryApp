
import React, {useEffect, useRef, useState} from 'react';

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
} from 'react-native';

const VerificationScreen = ({navigation, route}) => {
  const [otp, setOtp] = useState(['', '', '', '']);

  const inputRefs = useRef([]);

  const email = route?.params?.email || '';

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleOtpChange = (value, index) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;

    setOtp(updatedOtp);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key, index) => {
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

  const handleContinue = () => {
    const enteredOtp = otp.join('');

    if (enteredOtp.length !== 4) {
      Alert.alert(
        'Error',
        'Please enter the 4-digit verification code',
      );
      return;
    }

    Keyboard.dismiss();

    //api

    navigation.navigate('CreateNewPasswordScreen', {
      email: email,
      otp: enteredOtp,
    });
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);

    inputRefs.current[0]?.focus();

    // resend api

    Alert.alert(
      'OTP',
      'A new verification code has been requested.',
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

     
      <View style={styles.imageContainer}>
        <Image
           source={require('../../assets/image/AuthImages/Verification.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

     
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>
          Enter Verification Code
        </Text>

        <Text style={styles.subHeading}>
          Enter the 4-digit verification code
        </Text>
      </View>

     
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
          Didn't get a code?{' '}
        </Text>

        <TouchableOpacity onPress={handleResend}>
          <Text style={styles.resendLink}>
            Resend
          </Text>
        </TouchableOpacity>
      </View>

      {/* CONTINUE BUTTON */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.continueButton}
          activeOpacity={0.8}
          onPress={handleContinue}>

          <Text style={styles.buttonText}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
  },

  // ILLUSTRATION
  imageContainer: {
    alignItems: 'center',
    marginTop: 140,
    marginBottom: 25,
  },

  image: {
    width: 200,
    height: 200,
  },

  // HEADING
  headingContainer: {
    alignItems: 'center',
    marginTop: 0,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#172451',
  },

  subHeading: {
    fontSize: 16,
    color: '#858BA1',
    marginTop: 10,
  },

  // OTP
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingHorizontal:20
  },

  otpInput: {
    width: 50,
    height: 45,
    borderWidth: 1,
    borderColor: '#D9DDE8',
    borderRadius: 3,
    fontSize: 17,
    color: '#111111',
    padding: 0,
    
  },

  // RESEND
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 17,
  },

  resendText: {
    fontSize: 18,
    color: '#777D96',
  },

  resendLink: {
    fontSize: 18,
    color: '#1556B5',
    fontWeight: '700',
  },

  // BOTTOM BUTTON
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },

  continueButton: {
    height: 55,
    backgroundColor: '#0D91B0',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:15
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
