import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import JobListings from './JobListings';
import Profile from './Profile';

function App() {
  return (
    <Router>
      <div>
        {/* Add a Bootstrap navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">Job Platform</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/jobs">Jobs</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">Profile</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/jobs" element={<JobListings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="mt-5">
          <p>&copy; 2024 Job Recruitment Platform. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
