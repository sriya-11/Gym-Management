import API from './api';

export const getAllMembers = () => API.get('/members');
export const getAllPayments = () => API.get('/payments');