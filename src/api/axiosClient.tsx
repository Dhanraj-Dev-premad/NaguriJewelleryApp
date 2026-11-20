import axios from 'axios';

// Create Axios Instance

const axiosClient = axios.create({

  baseURL: 'http://147.93.20.138:8808/api/v1/users/',

  timeout: 10000,

  headers: {
    'Content-Type': 'application/json',
  },

});


// REQUEST INTERCEPTOR

axiosClient.interceptors.request.use(

  config => {

    console.log('REQUEST:', config.url);

    return config;

  },

  error => {

    return Promise.reject(error);

  }

);


// RESPONSE INTERCEPTOR

axiosClient.interceptors.response.use(

  response => {

    console.log('SUCCESS:', response.status);

    return response;

  },

  error => {

    if (error.response) {

      console.log(
        'SERVER ERROR:',
        error.response.status
      );

    } else if (error.request) {

      console.log('NETWORK ERROR');

    } else {

      console.log('ERROR:', error.message);

    }

    return Promise.reject(error);

  }

);


export default axiosClient;