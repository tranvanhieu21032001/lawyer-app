import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import { selectIsAuthenticated } from '../../features/auth/authSelectors';
import { LoginForm } from '../../features/auth/components/LoginForm';

export function LoginPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (isAuthenticated) {
    return <Navigate replace to="/dashboard" />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-primary-800 px-4 py-12">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-white/10 to-transparent blur-2xl" />
      <LoginForm />
    </div>
  );
}
