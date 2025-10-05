import React, { useState } from 'react';
import RegisterForm from '../../components/auth/RegisterForm';
import AuthLayout from '../../layouts/AuthLayout';
import { useAuth } from '../../hooks/useAuth';

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const [error, setError] = useState(null);

  const handleRegister = async (formData) => {
    setError(null);
    const result = await register(formData);
    if (!result.success) {
      setError(result.error);
    }
    // Redirection happens inside useAuth hook on success
  };

  return (
    <AuthLayout>
      <RegisterForm onSubmit={handleRegister} isLoading={loading} error={error} />
    </AuthLayout>
  );
};

export default RegisterPage;