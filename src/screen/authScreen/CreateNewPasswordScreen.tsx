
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

import MaterialIcons from '@react-native-vector-icons/material-icons';

const CreateNewPasswordScreen = ({navigation}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all the fields');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Error',
        'Password must be at least 6 characters',
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // reset password api

    Alert.alert(
      'Success',
      'Your password has been changed successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('LoginScreen'),
        },
      ],
    );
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
               source={require('../../assets/image/AuthImages/NewPass.png')}
              style={styles.illustration}
              resizeMode="contain"
            />
            
          </View>

         
          <Text style={styles.heading}>
            Create New Password
          </Text>

         
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Enter New Password
            </Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter New Password"
                placeholderTextColor="#777777"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() =>
                  setShowPassword(!showPassword)
                }>

                <MaterialIcons
                  name={
                    showPassword
                      ? 'visibility'
                      : 'visibility-off'
                  }
                  size={22}
                  color="#252951"
                />
              </TouchableOpacity>
            </View>
          </View>

       
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Confirm Password
            </Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Confirm Password"
                placeholderTextColor="#777777"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }>

                <MaterialIcons
                  name={
                    showConfirmPassword
                      ? 'visibility'
                      : 'visibility-off'
                  }
                  size={22}
                  color="#252951"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* SUBMIT BUTTON */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={styles.submitButton}
              activeOpacity={0.8}
              onPress={handleSubmit}>

              <Text style={styles.buttonText}>
                Submit
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateNewPasswordScreen;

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
    marginTop: 120,
    marginBottom: 34,
  },

  illustration: {
    width: 200,
    height: 200,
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
    marginBottom: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252951',                            
    marginBottom: 6,
  },

  // PASSWORD
  passwordContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: '#D4D8E3',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#222222',
  },

  eyeButton: {
    height: '100%',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // BUTTON
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 6,
    marginTop: 30,
  },

  submitButton: {
    height: 55,
    backgroundColor: '#0D91B0',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
