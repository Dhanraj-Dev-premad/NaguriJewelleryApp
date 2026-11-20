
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
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';

const ForgotPasswordScreen = ({navigation}) => {
  const [email, setEmail] = useState('');

  const handleSend = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    
    const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailCheck.test(trimmedEmail)) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address',
      );
      return;
    }

    //api

    navigation.navigate('VerificationScreen', {
      email: trimmedEmail,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

        
          <View style={styles.imageContainer}>
            <Image
               source={require('../../assets/image/AuthImages/login.png')}
              style={styles.illustration}
              resizeMode="contain"
            />
          </View>

          {/* HEADING */}
          <Text style={styles.heading}>
            Forgot Your Password
          </Text>

          {/* EMAIL INPUT */}
          <View style={styles.inputContainer}>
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
            />
          </View>

          {/* SEND BUTTON */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={styles.sendButton}
              activeOpacity={0.8}
              onPress={handleSend}>

              <Text style={styles.buttonText}>
                Send
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  // ILLUSTRATION
  imageContainer: {
    alignItems: 'center',
    marginTop: 125,
    marginBottom: 35,
  },

  illustration: {
    width: 210,
    height: 210,
  },

  // HEADING
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#292D60',
    textAlign: 'center',
    marginBottom: 29,
  },

  // INPUT
  inputContainer: {
    marginHorizontal: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252951',
    marginBottom: 6,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#D4D8E3',
    borderRadius: 4,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#222222',
  },

  // BUTTON
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 6,
    marginTop: 30,
  },

  sendButton: {
    height: 55,
    backgroundColor: '#0D91B0',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal:10,
    marginBottom:15
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',

  },
});
