import axiosClient from '../api/axiosClient';

export const getAuth = async () => {

  const response = await axiosClient.get('/auth');

  return response.data;

};