import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserShield, FaChalkboardTeacher, FaUserGraduate, FaChartLine, FaPlusCircle, FaBook } from 'react-icons/fa';

const Dashboard = () => {
  const { role, user } = useAuth();

  const renderStudentDashboard = () => (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Student <span className="gradient-text">Dashboard</span></h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        <div className="glass" style={{ padding: '2rem', borderRadius: '2rem' }}>
          <FaBook style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }} />
          <h3>Enrolled Courses</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800' }}>4</p>
        </div>
        <div className="glass" style={{ padding: '2rem', borderRadius: '2rem' }}>
          <FaChartLine style={{ fontSize: '2.5rem', color: 'var(--secondary)', marginBottom: '1rem' }} />
          <h3>Average Progress</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800' }}>72%</p>
        </div>
      </div>
    </div>
  );

  const renderTeacherDashboard = () => (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Instructor <span className="gradient-text">Portal</span></h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass" style={{ padding: '2rem', borderRadius: '2rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <h3>Total Revenue</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent)' }}>$12,450</p>
        </div>
        <div className="glass" style={{ padding: '2rem', borderRadius: '2rem' }}>
          <h3>Total Students</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800' }}>1,240</p>
        </div>
      </div>
      <button className="glass" style={{ padding: '1rem 2rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: '700' }}>
        <FaPlusCircle /> Create New Course
      </button>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Admin <span className="gradient-text">Control Center</span></h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem' }}>
          <h4>Pending Approvals</h4>
          <p style={{ fontSize: '2rem', fontWeight: '800' }}>12</p>
        </div>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem' }}>
          <h4>Active Users</h4>
          <p style={{ fontSize: '2rem', fontWeight: '800' }}>5,241</p>
        </div>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem' }}>
          <h4>System Health</h4>
          <p style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent)' }}>99.9%</p>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '80vh' }}>
      {role === 'student' && renderStudentDashboard()}
      {role === 'teacher' && renderTeacherDashboard()}
      {(role === 'admin' || role === 'super_admin') && renderAdminDashboard()}
    </div>
  );
};

export default Dashboard;
