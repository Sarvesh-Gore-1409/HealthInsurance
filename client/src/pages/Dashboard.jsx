import React from 'react';
import DoctorDashboard from './DoctorDashboard';
import PatientDashboard from './PatientDashboard';
import StaffDashboard from './StaffDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
  // Get user from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const role = user?.role || 'doctor'; // Default to doctor for demo if not logged in

  switch (role) {
    case 'patient':
      return <PatientDashboard />;
    case 'doctor':
      return <DoctorDashboard />;
    case 'staff':
      return <StaffDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <DoctorDashboard />;
  }
};

export default Dashboard;
