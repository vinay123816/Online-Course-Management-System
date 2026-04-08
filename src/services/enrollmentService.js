import API from './api';

export const getEnrollments  = () => API.get('/enrollments');
export const enrollCourse    = (courseId) => API.post('/enrollments', { courseId });
export const unenrollCourse  = (courseId) => API.delete(`/enrollments/${courseId}`);
