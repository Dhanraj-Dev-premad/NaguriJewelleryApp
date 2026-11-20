
import React, {useState, useContext} from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import MaterialIcons from '@react-native-vector-icons/material-icons';

import {AuthContext} from '../../context/AuthContext';

const CreateAccountScreen = ({navigation}: any) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {register}: any = useContext(AuthContext);

  // CREATE ACCOUNT
  const handleCreateAccount = async () => {

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Error', 'Please fill all the fields');
      return;
    }

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {
      Alert.alert(
        'Error',
        'Password must be at least 6 characters',
      );
      return;
    }

    // CONFIRM PASSWORD VALIDATION
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {

      // SAVE USER DETAILS IN AUTH CONTEXT
      await register(
        name.trim(),
        email.trim(),
        password,
      );

      Alert.alert(
        'Success',
        'Account created successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('LoginScreen');
            },
          },
        ],
      );

    } catch (error) {

      console.log('Create Account Error:', error);

      Alert.alert(
        'Error',
        'Unable to create account. Please try again.',
      );
    }
  };

  return (
    <View style={styles.mainContainer}>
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

          {/* LOGO */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/image/AuthImages/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* CREATE ACCOUNT CARD */}
          <View style={styles.card}>
            <Text style={styles.heading}>
              Create Account
            </Text>

            {/* NAME */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Your Name
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Your Name"
                placeholderTextColor="#777777"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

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
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowPassword(!showPassword)
                  }
                  style={styles.eyeButton}>

                  <MaterialIcons
                    name={
                      showPassword
                        ? 'visibility'
                        : 'visibility-off'
                    }
                    size={22}
                    color="#333333"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* CONFIRM PASSWORD */}
            <View style={styles.inputGroup}>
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
                  onPress={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  style={styles.eyeButton}>

                  <MaterialIcons
                    name={
                      showConfirmPassword
                        ? 'visibility'
                        : 'visibility-off'
                    }
                    size={22}
                    color="#333333"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* CREATE ACCOUNT BUTTON */}
            <TouchableOpacity
              style={styles.createButton}
              activeOpacity={0.8}
              onPress={handleCreateAccount}>

              <Text style={styles.buttonText}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>

          {/* LOGIN */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Already have an account?{' '}
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('LoginScreen')
              }>

              <Text style={styles.loginLink}>
                Login
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateAccountScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 17,
    paddingBottom: 15,
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 88,
    marginBottom: 45,
  },

  logoImage: {
    width: 350,
    height: 130,
  },

  card: {
    backgroundColor: '#0D214B',
    borderRadius: 17,
    paddingHorizontal: 17,
    paddingTop: 17,
    paddingBottom: 25,
    width: '100%',
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 27,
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
  },

  passwordContainer: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 17,
    fontSize: 16,
    color: '#222222',
  },

  eyeButton: {
    paddingHorizontal: 13,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  createButton: {
    height: 55,
    backgroundColor: '#0D91B0',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 19,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },

  loginText: {
    fontSize: 18,
    color: '#111111',
  },

  loginLink: {
    fontSize: 18,
    color: '#0D214B',
    fontWeight: '800',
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
//   ScrollView,
//   StatusBar,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';

// const CreateAccountScreen = ({navigation}) => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleCreateAccount = () => {
//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !password ||
//       !confirmPassword
//     ) {
//       Alert.alert('Error', 'Please fill all the fields');
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       Alert.alert('Error', 'Please enter a valid email address');
//       return;
//     }

//     // Password validation
//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters',
//       );
//       return;
//     }

//     // Confirm password validation
//     if (password !== confirmPassword) {
//       Alert.alert('Error', 'Passwords do not match');
//       return;
//     }

//     Alert.alert(
//       'Success',
//       'Account created successfully!',
//     );

    
//   };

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

//           {/* LOGO */}
//           <View style={styles.logoContainer}>
//             <Image
//                          source={require('../../assets/image/AuthImages/logo.png')}
//                          style={styles.logoImage}
//                          resizeMode="contain"
//                        />
//           </View>

//           {/* CREATE ACCOUNT CARD */}
//           <View style={styles.card}>
//             <Text style={styles.heading}>
//               Create Account
//             </Text>

//             {/* NAME */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.label}>
//                 Your Name
//               </Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter Your Name"
//                 placeholderTextColor="#777777"
//                 value={name}
//                 onChangeText={setName}
//                 autoCapitalize="words"
//               />
//             </View>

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
//                   onPress={() =>
//                     setShowPassword(!showPassword)
//                   }
//                   style={styles.eyeButton}>

//                   <MaterialIcons
//                     name={
//                       showPassword
//                         ? 'visibility'
//                         : 'visibility-off'
//                     }
//                     size={22}
//                     color="#333333"
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {/* CONFIRM PASSWORD */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.label}>
//                 Confirm Password
//               </Text>

//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   style={styles.passwordInput}
//                   placeholder="Confirm Password"
//                   placeholderTextColor="#777777"
//                   value={confirmPassword}
//                   onChangeText={setConfirmPassword}
//                   secureTextEntry={!showConfirmPassword}
//                   autoCapitalize="none"
//                 />

//                 <TouchableOpacity
//                   onPress={() =>
//                     setShowConfirmPassword(!showConfirmPassword)
//                   }
//                   style={styles.eyeButton}>

//                   <MaterialIcons
//                     name={
//                       showConfirmPassword
//                         ? 'visibility'
//                         : 'visibility-off'
//                     }
//                     size={22}
//                     color="#333333"
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {/* CREATE ACCOUNT BUTTON */}
//             <TouchableOpacity
//               style={styles.createButton}
//               activeOpacity={0.8}
//               onPress={handleCreateAccount}>

//               <Text style={styles.buttonText}>
//                 Create Account
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {/* LOGIN */}
//           <View style={styles.loginContainer}>
//             <Text style={styles.loginText}>
//               Already have an account?{' '}
//             </Text>

//             <TouchableOpacity
//               onPress={() =>
//                 navigation.navigate('LoginScreen')
//               }>

//               <Text style={styles.loginLink}>
//                 Login
//               </Text>
//             </TouchableOpacity>
//           </View>

//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// export default CreateAccountScreen;

// const styles = StyleSheet.create({
//   mainContainer: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 17,
//     paddingBottom: 15,
//   },


//   logoContainer: {
//     alignItems: 'center',
//     marginTop: 88,
//     marginBottom: 45,
//   },

//   logoImage: {
//     width: 350,
//     height: 130,
//   },

  
//   card: {
//     backgroundColor: '#0D214B',
//     borderRadius: 17,
//     paddingHorizontal: 17,
//     paddingTop: 17,
//     paddingBottom: 25,
//     width: '100%',
//   },

//   heading: {
//     fontSize: 24,
//     fontWeight: '700',
//     color: '#FFFFFF',
//     textAlign: 'center',
//     marginBottom: 27,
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
//   },

//   // PASSWORD INPUT
//   passwordContainer: {
//     height: 55,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 4,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: 17,
//     fontSize: 16,
//     color: '#222222',
//   },

//   eyeButton: {
//     paddingHorizontal: 13,
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // CREATE BUTTON
//   createButton: {
//     height: 55,
//     backgroundColor: '#0D91B0',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 19,
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '700',
//   },

//   // LOGIN
//   loginContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 50,
//   },

//   loginText: {
//     fontSize: 18,
//     color: '#111111',
//   },

//   loginLink: {
//     fontSize: 18,
//     color: '#0D214B',
//     fontWeight: '800',
//   },
// });
