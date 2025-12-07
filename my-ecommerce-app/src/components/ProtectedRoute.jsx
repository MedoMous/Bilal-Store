import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

const ProtectedRoute = ({ children }) => {
    const { currentUser, userProfile, loading } = useAuth();

    // Show loading while checking auth
    if (loading) {
        return <Loading message="Checking access..." />;
    }

    // Check if user is logged in
    if (!currentUser) {
        alert('Please login to access admin panel');
        return <Navigate to="/login" replace />;
    }

    // Wait for user profile to load
    if (!userProfile) {
        return <Loading message="Loading profile..." />;
    }

    // Check if user is admin
    if (userProfile.role !== 'admin') {
        alert('Access denied. Admin privileges required.');
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;