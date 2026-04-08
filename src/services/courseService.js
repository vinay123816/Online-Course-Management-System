import API from './api';

export const getCourses     = () => API.get('/courses');
export const createCourse   = (course) => API.post('/courses', course);
export const deleteCourse   = (id) => API.delete(`/courses/${id}`);
