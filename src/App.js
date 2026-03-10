import React, { useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import './HomeStyle.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import LearnMore from './pages/LearnMore';
import Signup from './pages/signup'; 
import Login from './pages/login';
import Planner from './pages/Planner';
import TripCreated from './pages/TripCreated';
import Itinerary from './pages/Itinerary';
import Budget from './pages/Budget';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';

// --- PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('voyara_current_user');
  if (!isAuthenticated) {
    return <Navigate to="/signup" replace />;
  }
  return children;
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/learn-more" element={<LearnMore />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* LOCKED PAGES (Only for logged in users) */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
            <Route path="/planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
            <Route path="/trip-created" element={<ProtectedRoute><TripCreated /></ProtectedRoute>} />
            <Route path="/itinerary" element={<ProtectedRoute><Itinerary /></ProtectedRoute>} />
            <Route path="/budget" element={<ProtectedRoute><Budget /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;