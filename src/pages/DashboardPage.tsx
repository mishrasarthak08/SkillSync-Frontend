import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function DashboardPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#000000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 1rem',
  };

  const cardStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '40rem',
    backgroundColor: '#111827',
    borderRadius: '0.5rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    padding: '2rem',
    border: '1px solid #1f2937',
    color: '#ffffff',
  };

  const buttonStyle: React.CSSProperties = {
    padding: '0.75rem 1rem',
    backgroundColor: '#ef4444',
    color: '#ffffff',
    fontWeight: 600,
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Dashboard
        </h1>
        <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
          You are logged in. This is a sample dashboard page.
        </p>
        <button
          style={buttonStyle}
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/', { replace: true });
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
}


