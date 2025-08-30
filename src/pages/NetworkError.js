import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const NetworkError = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-50">
      <h1 className="text-3xl font-bold text-red-600 mb-4">Network Error</h1>
      <p className="text-lg mb-6">
        Unable to connect to the server. Please check:
      </p>
      <ul className="list-disc text-left mb-6">
        <li>Is your backend server running?</li>
        <li>Is the server address correct? (Currently: {process.env.REACT_APP_API_URL || 'http://localhost:8080'})</li>
        <li>Are you experiencing network connectivity issues?</li>
      </ul>
      <p>You will be redirected to the home page shortly...</p>
    </div>
  );
};

export default NetworkError;