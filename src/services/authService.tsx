
import axiosClient from '../api/axiosClient';

/*
  API 1: Register User
  POST /users/register
 */
export const registerUser = async (payload) => {
  const response = await axiosClient.post(
    '/users/register',
    payload
  );
  return response.data;
};

/*
  API 2: Verify Registration OTP
  POST /users/verify-registration-otp
 */
export const verifyRegistrationOtp = async (payload) => {
  const response = await axiosClient.post(
    '/users/verify-registration-otp',
    payload
  );
  return response.data;
};

/*
  API 3: Resend Registration OTP
  POST /users/resend-registration-otp
 */
export const resendRegistrationOtp = async (payload) => {
  const response = await axiosClient.post(
    '/users/resend-registration-otp',
    payload
  );
  return response.data;
};

/*
  API 4: Login User
  POST /users/login
 */
export const loginUser = async (payload) => {
  const response = await axiosClient.post(
    '/users/login',
    payload
  );
  return response.data;
};

/*
  API 5: Forgot Password
  POST /users/forgot-password
  Sends either email OR mobileNumber, never both.
 */
export const forgotPassword = async (payload) => {
  const body = {};

  if (payload.email) {
    body.email = payload.email;
  } else if (payload.mobileNumber) {
    body.mobileNumber = payload.mobileNumber;
  }

  const response = await axiosClient.post(
    '/users/forgot-password',
    body
  );

  return response.data;
};

/*
  API 6: Verify Forgot Password OTP
  POST /users/verify-otp
  Sends either email OR mobileNumber along with otp.
 */
export const verifyForgotPasswordOtp = async (payload) => {
  const body = {
    otp: payload.otp,
  };

  if (payload.email) {
    body.email = payload.email;
  } else if (payload.mobileNumber) {
    body.mobileNumber = payload.mobileNumber;
  }

  const response = await axiosClient.post(
    '/users/verify-otp',
    body
  );

  return response.data;
};

/*
 API 7: Change Password
  POST /users/change-password
 */
export const changePassword = async (payload) => {
  const response = await axiosClient.post(
    '/users/change-password',
    payload
  );

  return response.data;
};




























// import axiosClient from '../api/axiosClient';

// // Type definitions for requests and responses
// export interface RegisterPayload {
//   fullName: string;
//   email: string;
//   mobileNumber: string;
//   password: string;
// }

// export interface RegisterSuccessResponse {
//   statusCode: number;
//   data: {
//     email: string;
//     mobileNumber: string;
//     message: string;
//   };
//   message: string;
//   success: boolean;
// }

// export interface VerifyRegistrationOtpPayload {
//   email: string;
//   otp: string;
// }

// export interface ResendRegistrationOtpPayload {
//   email: string;
// }

// export interface ResendRegistrationOtpResponse {
//   statusCode: number;
//   data: {
//     email: string;
//     mobileNumber: string;
//   };
//   message: string;
//   success: boolean;
// }

// export interface LoginPayload {
//   email: string;
//   password: string;
// }

// export interface ForgotPasswordPayload {
//   email?: string;
//   mobileNumber?: string;
// }

// export interface ForgotPasswordResponse {
//   statusCode: number;
//   data: {
//     message: string;
//   };
//   message: string;
//   success: boolean;
// }

// export interface VerifyForgotPasswordOtpPayload {
//   email?: string;
//   mobileNumber?: string;
//   otp: string;
// }

// export interface VerifyForgotPasswordOtpResponse {
//   statusCode: number;
//   data: {
//     resetToken: string;
//   };
//   message: string;
//   success: boolean;
// }

// export interface ChangePasswordPayload {
//   newPassword: string;
//   confirmPassword: string;
//   resetToken: string;
// }

// export interface ChangePasswordResponse {
//   statusCode: number;
//   data: {
//     message: string;
//   };
//   message: string;
//   success: boolean;
// }

// /**
//  * API 1: Register User
//  * POST /users/register
//  */
// export const registerUser = async (
//   payload: RegisterPayload
// ): Promise<RegisterSuccessResponse> => {
//   const response = await axiosClient.post<RegisterSuccessResponse>(
//     '/users/register',
//     payload
//   );
//   return response.data;
// };

// /**
//  * API 2: Verify Registration OTP
//  * POST /users/verify-registration-otp
//  * Note: Success response structure has not been confirmed by backend,
//  * so we do not assume token fields.
//  */
// export const verifyRegistrationOtp = async (
//   payload: VerifyRegistrationOtpPayload
// ): Promise<any> => {
//   const response = await axiosClient.post(
//     '/users/verify-registration-otp',
//     payload
//   );
//   return response.data;
// };

// /**
//  * API 3: Resend Registration OTP
//  * POST /users/resend-registration-otp
//  */
// export const resendRegistrationOtp = async (
//   payload: ResendRegistrationOtpPayload
// ): Promise<ResendRegistrationOtpResponse> => {
//   const response = await axiosClient.post<ResendRegistrationOtpResponse>(
//     '/users/resend-registration-otp',
//     payload
//   );
//   return response.data;
// };

// /**
//  * API 4: Login User
//  * POST /users/login
//  * Note: Successful login response structure has not been captured.
//  * Token storage or persistent session is not assumed or implemented.
//  */
// export const loginUser = async (payload: LoginPayload): Promise<any> => {
//   const response = await axiosClient.post('/users/login', payload);
//   return response.data;
// };

// /**
//  * API 5: Forgot Password
//  * POST /users/forgot-password
//  * Sends either email OR mobileNumber, never both together.
//  */
// export const forgotPassword = async (
//   payload: ForgotPasswordPayload
// ): Promise<ForgotPasswordResponse> => {
//   const body: ForgotPasswordPayload = {};
//   if (payload.email) {
//     body.email = payload.email;
//   } else if (payload.mobileNumber) {
//     body.mobileNumber = payload.mobileNumber;
//   }

//   const response = await axiosClient.post<ForgotPasswordResponse>(
//     '/users/forgot-password',
//     body
//   );
//   return response.data;
// };

// /**
//  * API 6: Verify Forgot Password OTP
//  * POST /users/verify-otp
//  * Sends either email OR mobileNumber along with otp.
//  * Extracts data.resetToken on success.
//  */
// export const verifyForgotPasswordOtp = async (
//   payload: VerifyForgotPasswordOtpPayload
// ): Promise<VerifyForgotPasswordOtpResponse> => {
//   const body: VerifyForgotPasswordOtpPayload = {
//     otp: payload.otp,
//   };
//   if (payload.email) {
//     body.email = payload.email;
//   } else if (payload.mobileNumber) {
//     body.mobileNumber = payload.mobileNumber;
//   }

//   const response = await axiosClient.post<VerifyForgotPasswordOtpResponse>(
//     '/users/verify-otp',
//     body
//   );
//   return response.data;
// };

// /**
//  * API 7: Change Password
//  * POST /users/change-password
//  * Receives newPassword, confirmPassword, and resetToken.
//  */
// export const changePassword = async (
//   payload: ChangePasswordPayload
// ): Promise<ChangePasswordResponse> => {
//   const response = await axiosClient.post<ChangePasswordResponse>(
//     '/users/change-password',
//     payload
//   );
//   return response.data;
// };
