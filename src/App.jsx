import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CreateCourse from './pages/CreateCourse';
import CourseList from './pages/CourseList';
import EnrollCourse from './pages/EnrollCourse';
import AssignmentSubmit from './pages/AssignmentSubmit';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import * as courseService from './services/courseService';

// Default courses shown when backend is unreachable
const defaultCourses = [
  {
    id: 1,
    title: 'React for Beginners',
    description: 'Learn the fundamentals of React.js, hooks, and component-based architecture.',
    instructor: 'Dr. Sarah Collins',
    duration: '6 Weeks',
    level: 'Beginner',
    category: 'Web Development',
    image: '⚛️',
  },
  {
    id: 2,
    title: 'Advanced JavaScript',
    description: 'Deep dive into closures, async/await, prototypes, and modern ES6+ features.',
    instructor: 'Prof. Mark Evans',
    duration: '8 Weeks',
    level: 'Advanced',
    category: 'Programming',
    image: '🟨',
  },
  {
    id: 3,
    title: 'UI/UX Design Principles',
    description: 'Master user interface design, wireframing, and creating stunning user experiences.',
    instructor: 'Ms. Priya Sharma',
    duration: '5 Weeks',
    level: 'Intermediate',
    category: 'Design',
    image: '🎨',
  },
  {
    id: 4,
    title: 'Python Data Science',
    description: 'Explore data analysis, visualization, and machine learning using Python & Pandas.',
    instructor: 'Dr. Alan Wright',
    duration: '10 Weeks',
    level: 'Intermediate',
    category: 'Data Science',
    image: '🐍',
  },
];

function App() {
  const [courses, setCourses] = useState(defaultCourses);
  // Enrollments & submissions: in-memory only (no backend endpoints)
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [backendLive, setBackendLive] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Load courses from Spring Boot backend on startup
  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await courseService.getCourses();
        const loaded = res.data || [];
        // Sanitize data: remove empty objects
        const validCourses = loaded.filter(c => c && (c.title || c.id));
        
        // If backend is live, we use its courses (even if 0)
        setCourses(validCourses);
        setBackendLive(true);
        console.log(`✅ Backend connected — ${validCourses.length} courses loaded from MySQL`);
      } catch (err) {
        // Backend unreachable — use default samples
        setBackendLive(false);
        setCourses(defaultCourses);
        console.warn('⚠️ Backend offline — using default course data');
      }
    };
    loadCourses();
  }, []);

  // ─── Course CRUD ────────────────────────────────────────────────────────────
  const addCourse = async (course) => {
    if (backendLive) {
      // POST to Spring Boot → saved to MySQL
      const { data } = await courseService.createCourse(course);
      const saved = data || { ...course, id: Date.now() };
      setCourses((prev) => [...prev, saved]);
      return saved;
    } else {
      // In-memory fallback
      const saved = { ...course, id: Date.now() };
      setCourses((prev) => [...prev, saved]);
      return saved;
    }
  };

  const deleteCourse = async (id) => {
    if (backendLive) {
      try {
        await courseService.deleteCourse(id);
      } catch (err) {
        console.error('Delete failed on backend:', err);
        throw err;
      }
    }
    setCourses((prev) => prev.filter((c) => c.id !== id));
    setEnrolledCourses((prev) => prev.filter((c) => c.id !== id));
  };

  // ─── Enrollment (in-memory only) ────────────────────────────────────────────
  const enrollCourse = (course) => {
    if (enrolledCourses.some((c) => c.id === course.id)) return;
    setEnrolledCourses((prev) => [...prev, course]);
    return course;
  };

  const unenrollCourse = (courseId) => {
    setEnrolledCourses((prev) => prev.filter((c) => c.id !== courseId));
  };

  // ─── Submissions (in-memory only) ───────────────────────────────────────────
  const addSubmission = (submission) => {
    const saved = { ...submission, id: Date.now() };
    setSubmissions((prev) => [...prev, saved]);
    return saved;
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar user={currentUser} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home courses={courses} enrollCourse={enrollCourse} />} />
            <Route
              path="/admin"
              element={
                <AdminDashboard
                  courses={courses}
                  deleteCourse={deleteCourse}
                  enrolledCourses={enrolledCourses}
                  submissions={submissions}
                />
              }
            />
            <Route
              path="/student"
              element={
                <StudentDashboard
                  courses={courses}
                  enrolledCourses={enrolledCourses}
                  enrollCourse={enrollCourse}
                  unenrollCourse={unenrollCourse}
                  submissions={submissions}
                />
              }
            />
            <Route path="/create-course" element={<CreateCourse addCourse={addCourse} />} />
            <Route
              path="/courses"
              element={<CourseList courses={courses} enrollCourse={enrollCourse} enrolledCourses={enrolledCourses} />}
            />
            <Route
              path="/enroll"
              element={<EnrollCourse courses={courses} enrollCourse={enrollCourse} enrolledCourses={enrolledCourses} />}
            />
            <Route
              path="/submit-assignment"
              element={<AssignmentSubmit enrolledCourses={enrolledCourses} addSubmission={addSubmission} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
