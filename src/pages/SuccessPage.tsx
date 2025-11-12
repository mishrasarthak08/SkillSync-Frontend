import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const message = (location.state as { message?: string })?.message || 'Success!';

  useEffect(() => {
    // Redirect to login after 3 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#000000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 1rem',
  };

  return (
    <div style={containerStyle}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <svg
            style={{ margin: '0 auto', height: '4rem', width: '4rem', color: '#10b981' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 style={{ 
          fontSize: '2.25rem', 
          fontWeight: '700', 
          color: '#ffffff', 
          marginBottom: '1rem' 
        }}>
          {message}
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.125rem' }}>
          Redirecting to login page...
        </p>
      </div>
    </div>
  );
}
