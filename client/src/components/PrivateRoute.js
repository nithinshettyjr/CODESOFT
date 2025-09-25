import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { userInfo } = useSelector((state) => state.user);

  // If not logged in, redirect to login
  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  // If admin route but user is not admin, redirect to dashboard
  if (adminOnly && !userInfo.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PrivateRoute;
