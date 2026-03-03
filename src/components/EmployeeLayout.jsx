import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import '../styles/Employee.css';

const EmployeeLayout = () => {
  useEffect(() => {
    // Add the class to the body when the component mounts
    document.body.classList.add('employee-page');

    // Remove the class when the component unmounts
    return () => {
      document.body.classList.remove('employee-page');
    };
  }, []);

  return <Outlet />;
};

export default EmployeeLayout;
