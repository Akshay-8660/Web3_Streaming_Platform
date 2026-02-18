import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Achievements from './pages/Achievements';
import Settings from "./pages/settings";

import Home from './pages/Home';
import VideoDetail from './pages/VideoDetail';
import Launchpad from './pages/Launchpad';
import TokenDetail from './pages/TokenDetail';
import Upload from './pages/Upload';
import Dashboard from './pages/Dashboard';
import SetupGuide from './pages/SetupGuide';
import { Login } from './pages/Auth';

import CreateToken from './pages/CreateToken';  // ⭐ NEW IMPORT

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // In a real app, check auth state. Here Layout wraps all protected pages.
  return <Layout>{children}</Layout>;
};

const App = () => {
  return (
    <HashRouter>
      <Routes>
        
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/video/:id" element={<ProtectedRoute><VideoDetail /></ProtectedRoute>} />

        {/* Launchpad */}
        <Route path="/launchpad" element={<ProtectedRoute><Launchpad /></ProtectedRoute>} />
        <Route path="/launchpad/:id" element={<ProtectedRoute><TokenDetail /></ProtectedRoute>} />

        {/* ⭐ REAL Create Token Page */}
        <Route path="/launchpad/create" element={<ProtectedRoute><CreateToken /></ProtectedRoute>} />

        {/* Upload & Dashboard */}
        <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Setup & Settings */}
<Route path="/setup" element={<ProtectedRoute><SetupGuide /></ProtectedRoute>} />
<Route
  path="/settings"
  element={<ProtectedRoute><Settings /></ProtectedRoute>}
/>

        {/* Redirect Root */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
  path="/achievements"
  element={<ProtectedRoute><Achievements /></ProtectedRoute>}
/>

        
      </Routes>
    </HashRouter>
  );
};

export default App;
