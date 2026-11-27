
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
  useWindowDimensions,
  Modal,
  Pressable,
  Keyboard,
  ActivityIndicator,
} from 'react-native';

import MaterialIcons from '@react-native-vector-icons/material-icons';

import {
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';
import { changePassword } from '../../services/authService';
import { parseApiError } from '../../api/axiosClient';

const CreateNewPasswordScreen = ({navigation, route}: any) => {

  const {width, height} = useWindowDimensions();

  const resetToken = route?.params?.resetToken || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  // SUBMIT PASSWORD

  const handleSubmit = async () => {
    if (loading) return;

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

    if (!resetToken) {
      Alert.alert(
        'Error',
        'Missing reset token. Please restart the password recovery process.',
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('ForgotPasswordScreen');
            },
          },
        ]
      );
      return;
    }

    Keyboard.dismiss();

    try {
      setLoading(true);

      const res = await changePassword({
        newPassword: password,
        confirmPassword: confirmPassword,
        resetToken: resetToken,
      });

      const msg =
        res?.message ||
        res?.data?.message ||
        'Password changed successfully. You can now login with your new password.';
      setSuccessMessage(msg);

      // Show modal on API success
      setModalVisible(true);
    } catch (error) {
      const errorMsg = parseApiError(error);
      Alert.alert('Password Change Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN BUTTON

  const handleLogin = () => {

    setModalVisible(false);

    navigation.reset({
      index: 0,
      routes: [{name: 'LoginScreen'}],
    });
  };

  // CLOSE MODAL BY OUTSIDE PRESS

  const handleOutsidePress = () => {
    setModalVisible(false);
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

          {/* EXISTING IMAGE */}

          <Image
            source={require('../../assets/image/AuthImages/CNV.png')}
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
            Create New Password
          </Text>

        </View>

        {/* NEW PASSWORD */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Create New Password
          </Text>

          <View style={styles.passwordContainer}>

            <TextInput
              style={styles.passwordInput}
              placeholder="Enter New Password"
              placeholderTextColor="#999999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
              activeOpacity={0.7}
            >

              <MaterialIcons
                name={
                  showPassword
                    ? 'visibility'
                    : 'visibility-off'
                }
                size={17}
                color="#222222"
              />

            </TouchableOpacity>

          </View>

        </View>

        {/* CONFIRM PASSWORD */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Confirm Password
          </Text>

          <View style={styles.passwordContainer}>

            <TextInput
              style={styles.passwordInput}
              placeholder="Confirm Password"
              placeholderTextColor="#999999"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              activeOpacity={0.7}
            >

              <MaterialIcons
                name={
                  showConfirmPassword
                    ? 'visibility'
                    : 'visibility-off'
                }
                size={17}
                color="#222222"
              />

            </TouchableOpacity>

          </View>

        </View>

        {/* SUBMIT BUTTON */}

        <View style={styles.bottomContainer}>

          <TouchableOpacity
            style={[styles.submitButton, loading && {opacity: 0.7}]}
            activeOpacity={0.8}
            onPress={handleSubmit}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>
                SUBMIT
              </Text>
            )}

          </TouchableOpacity>

        </View>

      </KeyboardAwareScrollView>

      {/* PASSWORD SUCCESS MODAL */}

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
        onRequestClose={handleOutsidePress}
      >

        <View style={styles.modalOverlay}>

          {/* OUTSIDE PRESS AREA */}

          <Pressable
            style={styles.outsideArea}
            onPress={handleOutsidePress}
          />

          {/* MODAL BOX */}

          <View style={styles.modalContainer}>

            {/* SUCCESS ICON */}

            <View style={styles.successIconContainer}>

              <MaterialIcons
                name="check-circle-outline"
                size={58}
                color="#079B13"
              />

            </View>

            {/* TITLE */}

            <Text style={styles.modalTitle}>
              Password Changed
            </Text>

            {/* DESCRIPTION */}

            <Text style={styles.modalDescription}>
              {successMessage || (
                <>
                  You Can Now Use Your New Password
                  {'\n'}
                  To Login To Your Account.
                </>
              )}
            </Text>

            {/* LOGIN BUTTON */}

            <TouchableOpacity
              style={styles.loginButton}
              activeOpacity={0.8}
              onPress={handleLogin}
            >

              <Text style={styles.loginButtonText}>
                Login
              </Text>

            </TouchableOpacity>

          </View>

          {/* OUTSIDE PRESS AREA */}

          <Pressable
            style={styles.outsideArea}
            onPress={handleOutsidePress}
          />

        </View>

      </Modal>

    </View>
  );
};

export default CreateNewPasswordScreen;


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
    paddingHorizontal: 13,
    paddingBottom: 15,
  },

  // HEADER

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    overflow: 'hidden',
    marginHorizontal: -13,
  },

  headerEllipse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },

  illustration: {
    marginTop: 65,
    zIndex: 1,
  },

  // HEADING

  headingContainer: {
    alignItems: 'center',
    marginTop: 30,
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
    marginBottom: 9,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 5,
  },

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

  // BOTTOM BUTTON

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 25,
    paddingBottom: 0,
  },

  submitButton: {
    height: 55,
    backgroundColor: '#C88A0B',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // MODAL OVERLAY

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.68)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 17,
  },

  outsideArea: {
    flex: 1,
    width: '100%',
  },

  // MODAL BOX

  modalContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 34,
    alignItems: 'center',
  },

  // SUCCESS ICON

  successIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  // MODAL TITLE

  modalTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#252525',
    textAlign: 'center',
    marginBottom: 7,
  },

  // MODAL DESCRIPTION

  modalDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#858585',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 14,
  },

  // MODAL LOGIN BUTTON

  loginButton: {
    width: '100%',
    height: 45,
    backgroundColor: '#C88A0B',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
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
//   useWindowDimensions,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';

// import {
//   KeyboardAwareScrollView,
// } from 'react-native-keyboard-controller';

// const CreateNewPasswordScreen = ({navigation}) => {

//   const {width, height} = useWindowDimensions();

//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // SUBMIT PASSWORD

//   const handleSubmit = () => {

//     if (!password || !confirmPassword) {
//       Alert.alert('Error', 'Please fill all the fields');
//       return;
//     }

//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters',
//       );
//       return;
//     }

//     if (password !== confirmPassword) {
//       Alert.alert('Error', 'Passwords do not match');
//       return;
//     }

//     // RESET PASSWORD API

//     Alert.alert(
//       'Success',
//       'Your password has been changed successfully!',
//       [
//         {
//           text: 'OK',
//           onPress: () => navigation.navigate('LoginScreen'),
//         },
//       ],
//     );
//   };

//   return (

//     <View style={styles.mainContainer}>

//       <StatusBar
//         backgroundColor="#F8F4E9"
//         barStyle="dark-content"
//       />

//       <KeyboardAwareScrollView
//         style={styles.keyboardContainer}
//         contentContainerStyle={[
//           styles.scrollContainer,
//           {
//             minHeight: height,
//           },
//         ]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//         bottomOffset={20}
//       >

//         {/* HEADER WITH ELLIPSE */}

//         <View
//           style={[
//             styles.imageContainer,
//             {
//               height: height * 0.43,
//             },
//           ]}
//         >

//           {/* ELLIPSE BACKGROUND */}

//           <View
//             style={[
//               styles.headerEllipse,
//               {
//                 width: width * 1.6,
//                 height: height * 0.65,
//                 borderRadius: height * 0.325,
//                 left: -width * 0.3,
//                 top: -height * 0.22,
//               },
//             ]}
//           />

//           {/* EXISTING IMAGE */}

//           <Image
//             source={require('../../assets/image/AuthImages/NewPass.png')}
//             style={[
//               styles.illustration,
//               {
//                 width: width * 0.65,
//                 height: height * 0.26,
//               },
//             ]}
//             resizeMode="contain"
//           />

//         </View>

//         {/* HEADING */}

//         <View style={styles.headingContainer}>

//           <Text style={styles.heading}>
//             Create New Password
//           </Text>

//         </View>

//         {/* NEW PASSWORD */}

//         <View style={styles.inputContainer}>

//           <Text style={styles.label}>
//             Create New Password
//           </Text>

//           <View style={styles.passwordContainer}>

//             <TextInput
//               style={styles.passwordInput}
//               placeholder="Enter New Password"
//               placeholderTextColor="#999999"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!showPassword}
//               autoCapitalize="none"
//               autoCorrect={false}
//               returnKeyType="next"
//             />

//             <TouchableOpacity
//               style={styles.eyeButton}
//               onPress={() => setShowPassword(!showPassword)}
//               activeOpacity={0.7}
//             >

//               <MaterialIcons
//                 name={
//                   showPassword
//                     ? 'visibility'
//                     : 'visibility-off'
//                 }
//                 size={17}
//                 color="#222222"
//               />

//             </TouchableOpacity>

//           </View>

//         </View>

//         {/* CONFIRM PASSWORD */}

//         <View style={styles.inputContainer}>

//           <Text style={styles.label}>
//             Confirm Password
//           </Text>

//           <View style={styles.passwordContainer}>

//             <TextInput
//               style={styles.passwordInput}
//               placeholder="Confirm Password"
//               placeholderTextColor="#999999"
//               value={confirmPassword}
//               onChangeText={setConfirmPassword}
//               secureTextEntry={!showConfirmPassword}
//               autoCapitalize="none"
//               autoCorrect={false}
//               returnKeyType="done"
//               onSubmitEditing={handleSubmit}
//             />

//             <TouchableOpacity
//               style={styles.eyeButton}
//               onPress={() =>
//                 setShowConfirmPassword(!showConfirmPassword)
//               }
//               activeOpacity={0.7}
//             >

//               <MaterialIcons
//                 name={
//                   showConfirmPassword
//                     ? 'visibility'
//                     : 'visibility-off'
//                 }
//                 size={17}
//                 color="#222222"
//               />

//             </TouchableOpacity>

//           </View>

//         </View>

//         {/* SUBMIT BUTTON */}

//         <View style={styles.bottomContainer}>

//           <TouchableOpacity
//             style={styles.submitButton}
//             activeOpacity={0.8}
//             onPress={handleSubmit}
//           >

//             <Text style={styles.buttonText}>
//               Submit
//             </Text>

//           </TouchableOpacity>

//         </View>

//       </KeyboardAwareScrollView>

//     </View>
//   );
// };

// export default CreateNewPasswordScreen;


// // STYLES

// const styles = StyleSheet.create({

//   // MAIN CONTAINER

//   mainContainer: {
//     flex: 1,
//     backgroundColor: '#F8F4E9',
//   },

//   keyboardContainer: {
//     flex: 1,
//   },

//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 13,
//     paddingBottom: 15,
//   },

//   // HEADER

//   imageContainer: {
//     alignItems: 'center',
//     justifyContent: 'flex-start',

//     position: 'relative',
//     overflow: 'hidden',

//     marginHorizontal: -13,
//     width: undefined,
//   },

//   // ELLIPSE BACKGROUND

//   headerEllipse: {
//     position: 'absolute',
//     backgroundColor: '#F5EACB',
//   },

//   // ILLUSTRATION

//   illustration: {
//     marginTop: 65,
//     zIndex: 1,
//   },

//   // HEADING

//   headingContainer: {
//     alignItems: 'center',
//     marginTop: 30,
//     marginBottom: 17,
//   },

//   heading: {
//     fontSize: 15,
//     fontWeight: '700',
//     color: '#000000',
//     textAlign: 'center',
//   },

//   // INPUT

//   inputContainer: {
//     width: '100%',
//     marginBottom: 9,
//   },

//   label: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 5,
//   },

//   // PASSWORD

//   passwordContainer: {
//     height: 34,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 8,

//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',

//     paddingHorizontal: 13,

//     fontSize: 10,
//     color: '#222222',
//   },

//   eyeButton: {
//     height: '100%',
//     paddingHorizontal: 12,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // BOTTOM BUTTON

//   bottomContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',

//     marginTop: 25,
//     paddingBottom: 0,
//   },

//   submitButton: {
//     height: 30,

//     backgroundColor: '#C88A0B',

//     borderRadius: 25,

//     justifyContent: 'center',
//     alignItems: 'center',

//     marginBottom: 5,
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 11,
//     fontWeight: '700',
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
//   StatusBar,
//   Alert,
//   KeyboardAvoidingView,
//   ScrollView,
//   Platform,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';

// const CreateNewPasswordScreen = ({navigation}) => {
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleSubmit = () => {
//     if (!password || !confirmPassword) {
//       Alert.alert('Error', 'Please fill all the fields');
//       return;
//     }

//     if (password.length < 6) {
//       Alert.alert(
//         'Error',
//         'Password must be at least 6 characters',
//       );
//       return;
//     }

//     if (password !== confirmPassword) {
//       Alert.alert('Error', 'Passwords do not match');
//       return;
//     }

//     // reset password api

//     Alert.alert(
//       'Success',
//       'Your password has been changed successfully!',
//       [
//         {
//           text: 'OK',
//           onPress: () => navigation.navigate('LoginScreen'),
//         },
//       ],
//     );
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
//                source={require('../../assets/image/AuthImages/NewPass.png')}
//               style={styles.illustration}
//               resizeMode="contain"
//             />
            
//           </View>

         
//           <Text style={styles.heading}>
//             Create New Password
//           </Text>

         
//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>
//               Enter New Password
//             </Text>

//             <View style={styles.passwordContainer}>
//               <TextInput
//                 style={styles.passwordInput}
//                 placeholder="Enter New Password"
//                 placeholderTextColor="#777777"
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//               />

//               <TouchableOpacity
//                 style={styles.eyeButton}
//                 onPress={() =>
//                   setShowPassword(!showPassword)
//                 }>

//                 <MaterialIcons
//                   name={
//                     showPassword
//                       ? 'visibility'
//                       : 'visibility-off'
//                   }
//                   size={22}
//                   color="#252951"
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>

       
//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>
//               Confirm Password
//             </Text>

//             <View style={styles.passwordContainer}>
//               <TextInput
//                 style={styles.passwordInput}
//                 placeholder="Confirm Password"
//                 placeholderTextColor="#777777"
//                 value={confirmPassword}
//                 onChangeText={setConfirmPassword}
//                 secureTextEntry={!showConfirmPassword}
//                 autoCapitalize="none"
//               />

//               <TouchableOpacity
//                 style={styles.eyeButton}
//                 onPress={() =>
//                   setShowConfirmPassword(!showConfirmPassword)
//                 }>

//                 <MaterialIcons
//                   name={
//                     showConfirmPassword
//                       ? 'visibility'
//                       : 'visibility-off'
//                   }
//                   size={22}
//                   color="#252951"
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/* SUBMIT BUTTON */}
//           <View style={styles.bottomContainer}>
//             <TouchableOpacity
//               style={styles.submitButton}
//               activeOpacity={0.8}
//               onPress={handleSubmit}>

//               <Text style={styles.buttonText}>
//                 Submit
//               </Text>
//             </TouchableOpacity>
//           </View>

//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// export default CreateNewPasswordScreen;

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
//     marginTop: 120,
//     marginBottom: 34,
//   },

//   illustration: {
//     width: 200,
//     height: 200,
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
//     marginBottom: 10,
//   },

//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#252951',                            
//     marginBottom: 6,
//   },

//   // PASSWORD
//   passwordContainer: {
//     height: 55,
//     borderWidth: 1,
//     borderColor: '#D4D8E3',
//     borderRadius: 4,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   passwordInput: {
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: '#222222',
//   },

//   eyeButton: {
//     height: '100%',
//     paddingHorizontal: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   // BUTTON
//   bottomContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingBottom: 6,
//     marginTop: 30,
//   },

//   submitButton: {
//     height: 55,
//     backgroundColor: '#0D91B0',
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '700',
//   },
// });
