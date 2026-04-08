import API from './api';

export const getSubmissions    = () => API.get('/submissions');
export const submitAssignment  = (submission) => API.post('/submissions', submission);
