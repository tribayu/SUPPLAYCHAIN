

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/dashboard';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Arahkan halaman utama ke /login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Rute untuk halaman login */}
        <Route path="/login" element={<Login />} />

        {/* Rute untuk halaman register */}
        <Route path="/register" element={<Register />} />

        {/* Rute untuk halaman dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
