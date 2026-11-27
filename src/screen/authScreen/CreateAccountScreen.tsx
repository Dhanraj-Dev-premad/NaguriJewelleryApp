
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

import MaterialIcons from '@react-native-vector-icons/material-icons';
import { registerUser } from '../../services/authService';
import { parseApiError } from '../../api/axiosClient';

const CreateAccountScreen = ({navigation}: any) => {

  const {width, height} = useWindowDimensions();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  // CREATE ACCOUNT

  const handleCreateAccount = async () => {
    if (loading) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMobile = mobile.trim();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedMobile ||
      !password
    ) {
      Alert.alert('Error', 'Please fill all the fields');
      return;
    }

    // EMAIL VALIDATION

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // MOBILE VALIDATION

    if (!/^\d{10}$/.test(trimmedMobile)) {
      Alert.alert(
        'Error',
        'Please enter a valid 10-digit mobile number',
      );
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

    try {
      setLoading(true);

      const res = await registerUser({
        fullName: trimmedName,
        email: trimmedEmail,
        mobileNumber: trimmedMobile,
        password,
      });

      const successMsg =
        res?.data?.message ||
        res?.message ||
        'Registration initiated. Please verify your OTP.';

      Alert.alert('Success', successMsg, [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('VerificationScreen', {
              mode: 'registration',
              email: trimmedEmail,
              mobileNumber: trimmedMobile,
            });
          },
        },
      ]);
    } catch (error) {
      const errorMsg = parseApiError(error);
      Alert.alert('Registration Failed', errorMsg);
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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >

        {/* LOGO HEADER WITH ELLIPSE */}

        <View
          style={[
            styles.logoContainer,
            {
              height: height * 0.37,
            },
          ]}
        >

          {/* ELLIPSE BACKGROUND IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/Ellipse.png')}
            style={styles.logoEllipse}
            resizeMode="cover"
          />

          {/* EXISTING LOGO IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/logo.png')}
            style={
              styles.logoImage }
            resizeMode="contain"
          />

        </View>

        <View style={styles.padding}>

       

        {/* HEADING */}

        <View style={styles.headingContainer}>

          <Text style={styles.heading}>
            Create An Account
          </Text>

          <Text style={styles.subHeading}>
            Let's Create Your Account.
          </Text>

        </View>

        {/* FORM */}

        <View style={styles.formContainer}>

          {/* FULL NAME */}

          <View style={styles.inputGroup}>

            <Text style={styles.label}>
              Full Name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Your Name"
              placeholderTextColor="#999999"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
            />

          </View>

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

          {/* MOBILE NUMBER */}

          <View style={styles.inputGroup}>

            <Text style={styles.label}>
              Mobile Number
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Your Mobile Number"
              placeholderTextColor="#999999"
              value={mobile}
              onChangeText={setMobile}
              keyboardType="phone-pad"
              maxLength={10}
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
                placeholderTextColor="#999999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleCreateAccount}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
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

          {/* CREATE ACCOUNT BUTTON */}

          <TouchableOpacity
            style={[styles.createButton, loading && {opacity: 0.7}]}
            activeOpacity={0.8}
            onPress={handleCreateAccount}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>
                Create Account
              </Text>
            )}

          </TouchableOpacity>

        </View>

        {/* LOGIN LINK */}

        <View style={styles.loginContainer}>

          <Text style={styles.loginText}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('LoginScreen')}
          >

            <Text style={styles.loginLink}>
              Login
            </Text>

          </TouchableOpacity>

        </View>
         </View>

      </KeyboardAwareScrollView>

    </View>
  );
};

export default CreateAccountScreen;


// STYLES

const styles = StyleSheet.create({

  // MAIN BACKGROUND

  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F4E9',
  },
   keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
   // paddingHorizontal: 16,
    paddingBottom: 12,
  },

  // LOGO HEADER

  logoContainer: {
    width: '100%',

    alignItems: 'center',
    justifyContent: 'center',

    position: 'relative',
    overflow: 'hidden',

    marginHorizontal: -12,
    alignSelf: 'center',
  },

  // ELLIPSE ONLY BEHIND LOGO

  logoEllipse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },

  // LOGO IMAGE

  logoImage: {
    width:230,
    height:185,
    zIndex: 1,
   
  },

   padding:{
    paddingHorizontal:20

  },

  // HEADING

  headingContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 14,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'center',
  },

  subHeading: {
    fontSize: 14,
    color: '#222222',
    marginTop: 5,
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
    marginBottom: 6,
  },

  input: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#222222',
  },

  // PASSWORD

  passwordContainer: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#222222',
  },

  eyeButton: {
    height: '100%',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // CREATE ACCOUNT BUTTON

  createButton: {
    height: 55,
    backgroundColor: '#C88A0B',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 13,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // LOGIN

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 5,
  },

  loginText: {
    fontSize: 16,
    color: '#222222',
  },

  loginLink: {
    fontSize: 16,
    color: '#B66A00',
    fontWeight: '700',
    marginLeft: 3,
  },

});




















// import React, {useState, useContext} from 'react';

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
//   useWindowDimensions,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';

// import {AuthContext} from '../../context/AuthContext';

// const CreateAccountScreen = ({navigation}) => {

//   const {width, height} = useWindowDimensions();

//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [password, setPassword] = useState('');

//   const [showPassword, setShowPassword] = useState(false);

//   const {register} = useContext(AuthContext);

//   // CREATE ACCOUNT

//   const handleCreateAccount = async () => {

//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !mobile.trim() ||
//       !password
//     ) {
//       Alert.alert('Error', 'Please fill all the fields');
//       return;
//     }

//     // EMAIL VALIDATION

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       Alert.alert('Error', 'Please enter a valid email address');
//       return;
//     }

//     // MOBILE VALIDATION

//     if (!/^\d{10}$/.test(mobile.trim())) {
//       Alert.alert(
//         'Error',
//         'Please enter a valid 10-digit mobile number',
//       );
//       return;
//     }

//     // PASSWORD VALIDATION

//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters',
//       );
//       return;
//     }

//     try {

//       // REGISTER USER

//       await register(
//         name.trim(),
//         email.trim(),
//         password,
//       );

//       Alert.alert(
//         'Success',
//         'Account created successfully!',
//         [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.navigate('LoginScreen');
//             },
//           },
//         ],
//       );

//     } catch (error) {

//       console.log('Create Account Error:', error);

//       Alert.alert(
//         'Error',
//         'Unable to create account. Please try again.',
//       );
//     }
//   };

//   return (

//     <View style={styles.mainContainer}>

//       <StatusBar
//         backgroundColor="#F8F4E9"
//         barStyle="dark-content"
//       />

//       {/* BACKGROUND ELLIPSE */}

//       <View
//         style={[
//           styles.headerEllipse,
//           {
//             height: height * 0.37,
//             borderBottomLeftRadius: width * 0.52,
//             borderBottomRightRadius: width * 0.52,
//           },
//         ]}
//       />

//       <KeyboardAvoidingView
//         style={styles.keyboardContainer}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >

//         <ScrollView
//           contentContainerStyle={styles.scrollContainer}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >

//           {/* LOGO */}

//           <View
//             style={[
//               styles.logoContainer,
//               {
//                 height: height * 0.385,
//               },
//             ]}
//           >

//             <Image
//               source={require('../../assets/image/AuthImages/logo.png')}
//               style={[
//                 styles.logoImage,
//                 {
//                   width: width * 0.85,
//                   height: height * 0.29,
//                 },
//               ]}
//               resizeMode="contain"
//             />

//           </View>

//           {/* HEADING */}

//           <View style={styles.headingContainer}>

//             <Text style={styles.heading}>
//               Create An Account
//             </Text>

//             <Text style={styles.subHeading}>
//               Let's Create Your Account.
//             </Text>

//           </View>

//           {/* FORM */}

//           <View style={styles.formContainer}>

//             {/* FULL NAME */}

//             <View style={styles.inputGroup}>

//               <Text style={styles.label}>
//                 Full Name
//               </Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter Your Name"
//                 placeholderTextColor="#999999"
//                 value={name}
//                 onChangeText={setName}
//                 autoCapitalize="words"
//                 autoCorrect={false}
//                 returnKeyType="next"
//               />

//             </View>

//             {/* EMAIL */}

//             <View style={styles.inputGroup}>

//               <Text style={styles.label}>
//                 Email
//               </Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter Your Email Address"
//                 placeholderTextColor="#999999"
//                 value={email}
//                 onChangeText={setEmail}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 autoCorrect={false}
//                 returnKeyType="next"
//               />

//             </View>

//             {/* MOBILE NUMBER */}

//             <View style={styles.inputGroup}>

//               <Text style={styles.label}>
//                 Mobile Number
//               </Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter Your Mobile Number"
//                 placeholderTextColor="#999999"
//                 value={mobile}
//                 onChangeText={setMobile}
//                 keyboardType="phone-pad"
//                 maxLength={10}
//                 returnKeyType="next"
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
//                   placeholderTextColor="#999999"
//                   value={password}
//                   onChangeText={setPassword}
//                   secureTextEntry={!showPassword}
//                   autoCapitalize="none"
//                   autoCorrect={false}
//                   returnKeyType="done"
//                   onSubmitEditing={handleCreateAccount}
//                 />

//                 <TouchableOpacity
//                   onPress={() => setShowPassword(!showPassword)}
//                   style={styles.eyeButton}
//                   activeOpacity={0.7}
//                 >

//                   <MaterialIcons
//                     name={
//                       showPassword
//                         ? 'visibility'
//                         : 'visibility-off'
//                     }
//                     size={19}
//                     color="#333333"
//                   />

//                 </TouchableOpacity>

//               </View>

//             </View>

//             {/* CREATE ACCOUNT BUTTON */}

//             <TouchableOpacity
//               style={styles.createButton}
//               activeOpacity={0.8}
//               onPress={handleCreateAccount}
//             >

//               <Text style={styles.buttonText}>
//                 Create Account
//               </Text>

//             </TouchableOpacity>

//           </View>

//           {/* LOGIN LINK */}

//           <View style={styles.loginContainer}>

//             <Text style={styles.loginText}>
//               Already have an account?
//             </Text>

//             <TouchableOpacity
//               onPress={() => navigation.navigate('LoginScreen')}
//             >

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


// // STYLES

// const styles = StyleSheet.create({

//   mainContainer: {
//     flex: 1,
//     backgroundColor: '#F8F4E9',
//   },

//   keyboardContainer: {
//     flex: 1,
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 16,
//     paddingBottom: 15,
//   },

//   // BACKGROUND ELLIPSE

//   headerEllipse: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,

//     backgroundColor: '#F5EACB',

//     zIndex: 0,
//   },

//   // LOGO

//   logoContainer: {
//     width: '100%',

//     alignItems: 'center',
//     justifyContent: 'center',

//     zIndex: 1,
//   },

//   logoImage: {
//     marginTop: 5,
//   },

//   // HEADING

//   headingContainer: {
//     alignItems: 'center',
//     marginTop: 10,
//     marginBottom: 17,
//   },

//   heading: {
//     fontSize: 17,
//     fontWeight: '700',
//     color: '#000000',
//     textAlign: 'center',
//   },

//   subHeading: {
//     fontSize: 12,
//     color: '#222222',
//     marginTop: 5,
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
//     fontSize: 12,
//     fontWeight: '600',
//     marginBottom: 6,
//   },

//   input: {
//     height: 40,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 9,

//     paddingHorizontal: 15,

//     fontSize: 11,
//     color: '#222222',
//   },

//   // PASSWORD

//   passwordContainer: {
//     height: 40,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 9,

//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',

//     paddingHorizontal: 15,

//     fontSize: 11,
//     color: '#222222',
//   },

//   eyeButton: {
//     height: '100%',
//     paddingHorizontal: 12,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // CREATE ACCOUNT BUTTON

//   createButton: {
//     height: 36,

//     backgroundColor: '#C88A0B',

//     borderRadius: 25,

//     justifyContent: 'center',
//     alignItems: 'center',

//     marginTop: 13,
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   // LOGIN

//   loginContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',

//     marginTop: 22,
//     marginBottom: 5,
//   },

//   loginText: {
//     fontSize: 11,
//     color: '#222222',
//   },

//   loginLink: {
//     fontSize: 11,
//     color: '#B66A00',
//     fontWeight: '700',
//     marginLeft: 3,
//   },

// });






















































// import React, {useState, useContext} from 'react';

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

// import {AuthContext} from '../../context/AuthContext';

// const CreateAccountScreen = ({navigation}: any) => {

//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const {register}: any = useContext(AuthContext);

//   // CREATE ACCOUNT
//   const handleCreateAccount = async () => {

//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !password ||
//       !confirmPassword
//     ) {
//       Alert.alert('Error', 'Please fill all the fields');
//       return;
//     }

//     // EMAIL VALIDATION
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       Alert.alert('Error', 'Please enter a valid email address');
//       return;
//     }

//     // PASSWORD VALIDATION
//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters',
//       );
//       return;
//     }

//     // CONFIRM PASSWORD VALIDATION
//     if (password !== confirmPassword) {
//       Alert.alert('Error', 'Passwords do not match');
//       return;
//     }

//     try {

//       // SAVE USER DETAILS IN AUTH CONTEXT
//       await register(
//         name.trim(),
//         email.trim(),
//         password,
//       );

//       Alert.alert(
//         'Success',
//         'Account created successfully!',
//         [
//           {
//             text: 'OK',
//             onPress: () => {
//               navigation.navigate('LoginScreen');
//             },
//           },
//         ],
//       );

//     } catch (error) {

//       console.log('Create Account Error:', error);

//       Alert.alert(
//         'Error',
//         'Unable to create account. Please try again.',
//       );
//     }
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
//               source={require('../../assets/image/AuthImages/logo.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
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
