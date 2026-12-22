

import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

function ProtectedRoute( {children, roles } ) {
       
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="text-center mt-5"> Loading... </div>;
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />
    }

    return children;
}

export default ProtectedRoute
