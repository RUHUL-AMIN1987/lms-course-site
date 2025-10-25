import React, { useContext } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { user } = useContext(AuthContext);
    
    console.log(user);

    if (!user) {
        // যদি user login না থাকে, login page-এ পাঠাও
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default PrivateRoute;
