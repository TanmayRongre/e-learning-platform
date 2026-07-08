import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Courses from './views/Courses';
import CourseDetails from './views/CourseDetails';
import About from './views/About';
import Dashboard from './views/Dashboard';
import NotFound from './views/NotFound';

function App() {
  return (
    <Router>
      {/* Universal premium Navigation Bar */}
      <Navbar />

      {/* Main content wrapper containing dynamic view rendering */}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          {/* Dynamic route with URL parameter */}
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Catch-all route for handling 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Universal premium Footer */}
      <Footer />
    </Router>
  );
}

export default App;
