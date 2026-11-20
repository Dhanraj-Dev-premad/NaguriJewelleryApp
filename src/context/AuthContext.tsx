
import React, {
  createContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext({
  user: {
    gmail: '',
    password: '',
    name: '',
    phoneNo: '',
  },

  isLoggedIn: false,
  loading: true,

  login: async (email: string, pass: string) => {},
  register: async (
    name: string,
    email: string,
    password: string,
  ) => {},
  logout: async () => {},
});

export const AuthProvider = ({children}: any) => {

  const [user, setUser] = useState({
    gmail: 'unknownPro@gmail.com',
    password: 'Pro@1234',
    name: 'Unknown',
    phoneNo: '1234567891',
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  // CHECK LOGIN
  const checkLogin = async () => {
    try {
      const savedGmail = await AsyncStorage.getItem('gmail');
      const savedPassword = await AsyncStorage.getItem('password');
      const savedName = await AsyncStorage.getItem('name');

      if (savedGmail && savedPassword) {
        setUser(prev => ({
          ...prev,
          gmail: savedGmail,
          password: savedPassword,
          name: savedName || prev.name,
        }));

        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Check Login Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const register = async (
    name: string,
    email: string,
    password: string,
  ) => {
    try {
      await AsyncStorage.setItem('name', name);
      await AsyncStorage.setItem('gmail', email);
      await AsyncStorage.setItem('password', password);

      setUser(prev => ({
        ...prev,
        name: name,
        gmail: email,
        password: password,
      }));

      // Registration does not automatically log in
      setIsLoggedIn(false);

    } catch (error) {
      console.log('Register Error:', error);
      throw error;
    }
  };

  // LOGIN
  const login = async (email: string, pass: string) => {
    try {
      const savedGmail = await AsyncStorage.getItem('gmail');
      const savedPassword = await AsyncStorage.getItem('password');

      if (savedGmail !== email || savedPassword !== pass) {
        throw new Error('Invalid email or password');
      }

      setUser(prev => ({
        ...prev,
        gmail: email,
        password: pass,
      }));

      await AsyncStorage.setItem('gmail', email);
      await AsyncStorage.setItem('password', pass);

      setIsLoggedIn(true);

    } catch (error) {
      console.log('Login Error:', error);
      throw error;
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await AsyncStorage.removeItem('gmail');
      await AsyncStorage.removeItem('password');

      setUser(prev => ({
        ...prev,
        gmail: '',
        password: '',
      }));

      setIsLoggedIn(false);

    } catch (error) {
      console.log('Logout Error:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        loading,
        setUser,
        login,
        register,
        logout,
      } as any}>

      {children}

    </AuthContext.Provider>
  );
};


















// import React, {
//   createContext,
//   useEffect,
//   useState,
// } from 'react';

// import AsyncStorage from '@react-native-async-storage/async-storage';


// // Create Context
// export const AuthContext = createContext({
//   user: {
//     gmail: '',
//     password: '',
//     name: '',
//     phoneNo: '',
   
//   },

//   isLoggedIn: false,
//   loading: true,

//   login: async () => {},
//   logout: async () => {},
// });


// // Provider
// export const AuthProvider = ({children}) => {

//   // All user information in one object
//   const [user, setUser] = useState({
//     gmail: 'unknownPro@gmail.com',
//     password: 'Pro@1234',
//     name:'Unknown',
//     phoneNo: '1234567891',
   
//   });


//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const [loading, setLoading] = useState(true);


//   // Check login when app starts
//   useEffect(() => {
//     checkLogin();
//   }, []);


//   const checkLogin = async () => {

//     try {

//       const savedGmail =
//         await AsyncStorage.getItem('gmail');

//       const savedPassword =
//         await AsyncStorage.getItem('password');


//       if (savedGmail && savedPassword) {

//         setUser(prev => ({
//           ...prev,

//           gmail: savedGmail,
//           password: savedPassword,
//         }));

//         setIsLoggedIn(true);
//       }

//     } catch (error) {

//       console.log(
//         'Check Login Error:',
//         error,
//       );

//     } finally {

//       setLoading(false);

//     }
//   };


//   // Login
//   const login = async (email, pass) => {

//     try {

//       // Save ONLY gmail and password
//       await AsyncStorage.setItem(
//         'gmail',
//         email,
//       );

//       await AsyncStorage.setItem(
//         'password',
//         pass,
//       );


//       // Update user object
//       setUser(prev => ({
//         ...prev,

//         gmail: email,
//         password: pass,
//       }));


//       // User is logged in
//       setIsLoggedIn(true);

//     } catch (error) {

//       console.log(
//         'Login Error:',
//         error,
//       );

//       throw error;
//     }
//   };


//   // Logout
//   const logout = async () => {

//     try {

//       // Remove ONLY gmail and password
//       await AsyncStorage.removeItem('gmail');

//       await AsyncStorage.removeItem('password');


//       // Clear only gmail and password
//       setUser(prev => ({
//         ...prev,

//         gmail: '',
//         password: '',
//       }));


//       setIsLoggedIn(false);

//     } catch (error) {

//       console.log(
//         'Logout Error:',
//         error,
//       );
//     }
//   };


//   return (
//     <AuthContext.Provider
//       value={{
//         user,
       
//         isLoggedIn,
//         loading,
//         setUser,
//         login,
//         logout,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };







