import React, { useState } from 'react';
import LoginForm from '../../components/auth/LoginForm';
import AuthLayout from '../../layouts/AuthLayout';
import { useAuth } from '../../hooks/useAuth';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const [error, setError] = useState(null);

  const handleLogin = async (formData) => {
    setError(null);
    const result = await login(formData);
    if (!result.success) {
      setError(result.error);
    }
    // Redirection happens inside useAuth hook on success
  };

  return (
    <AuthLayout>
      <LoginForm onSubmit={handleLogin} isLoading={loading} error={error} />
    </AuthLayout>
  );
};

export default LoginPage;