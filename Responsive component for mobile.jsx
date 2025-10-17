import React, { useState, useEffect } from 'react';

const StudentInfo = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const student = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    course: "React Development"
  };

  const containerStyle = {
    padding: '16px',
    border: '1px solid #ccc',
    margin: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    display: 'flex',
    flexDirection: isDesktop ? 'row' : 'column',
    gap: isDesktop ? '20px' : '10px',
    alignItems: isDesktop ? 'center' : 'flex-start',
    fontSize: '16px'
  };

  const itemStyle = {
    flex: isDesktop ? '1' : 'unset'
  };

  return (
    <div style={containerStyle}>
      <div style={itemStyle}><strong>Name:</strong> {student.name}</div>
      <div style={itemStyle}><strong>Email:</strong> {student.email}</div>
      <div style={itemStyle}><strong>Course:</strong> {student.course}</div>
    </div>
  );
};

export default StudentInfo;
