import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Dashboard</h1>
        <button
          onClick={logout}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>
      
      {user ? (
        <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
          <h2>Welcome, {user.name}!</h2>
          <div style={{ marginTop: '20px' }}>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Organization ID:</strong> {user.orgId}</p>
            {user.orgName && <p><strong>Organization:</strong> {user.orgName}</p>}
          </div>
        </div>
      ) : (
        <div>
          <h2>Welcome!</h2>
          <p>Please log in to see your information.</p>
        </div>
      )}
      
      <div style={{ marginTop: '30px' }}>
        <h3>Your SaaS Application</h3>
        <p>This is your dashboard. You can now start building your application features here.</p>
      </div>
    </div>
  );
};

export default Dashboard;
