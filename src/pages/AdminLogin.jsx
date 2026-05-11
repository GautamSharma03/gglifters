import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAdminRegistrationStatus, loginAdmin, registerAdmin } from '../services/api';
import { getStoredAdmin, storeAdmin } from '../services/auth';

function AdminLogin() {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [registration, setRegistration] = useState({
    allowed: false,
    current: 0,
    max: 3,
    remaining: 0,
  });
  const [showCreateAdmin, setShowCreateAdmin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const admin = getStoredAdmin();
    if (admin?.token) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const status = await getAdminRegistrationStatus();
        if (!cancelled) setRegistration(status);
      } catch {
        if (!cancelled) {
          setRegistration((prev) => ({ ...prev, allowed: false }));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const admin = await loginAdmin(formData);
      storeAdmin(admin);
      const redirectTo = location.state?.from?.pathname || '/admin';
      navigate(redirectTo, { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const onRegister = async (event) => {
    event.preventDefault();
    setError('');
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setIsRegistering(true);
    try {
      const admin = await registerAdmin({
        username: registerData.username.trim(),
        password: registerData.password,
      });
      storeAdmin(admin);
      const status = await getAdminRegistrationStatus();
      setRegistration(status);
      setRegisterData({ username: '', password: '', confirmPassword: '' });
      setShowCreateAdmin(false);
      const redirectTo = location.state?.from?.pathname || '/admin';
      navigate(redirectTo, { replace: true });
    } catch (registerError) {
      setError(registerError.message);
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 pt-24 pb-12">
      <div className="w-full max-w-md space-y-4">
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-dark-900 mb-1">Admin Login</h1>
          <p className="text-gray-500 text-sm mb-6">Access product upload and management panel.</p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm p-3">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-dark-700 mb-1">Username</label>
              <input
                value={formData.username}
                onChange={(event) => setFormData((prev) => ({ ...prev, username: event.target.value }))}
                required
                autoComplete="username"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-sm text-dark-700 mb-1">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))}
                required
                autoComplete="current-password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-600 text-white rounded-lg py-2.5 font-semibold hover:bg-brand-700 disabled:opacity-70"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {registration.allowed && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setShowCreateAdmin((v) => !v);
                }}
                className="text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                {showCreateAdmin ? 'Cancel creating account' : `Create admin account (${registration.remaining} of ${registration.max} slots left)`}
              </button>
            </div>
          )}

          {!registration.allowed && registration.max > 0 && (
            <p className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
              Admin registration is closed — all {registration.max} admin accounts exist. Use an existing login.
            </p>
          )}
        </div>

        {registration.allowed && showCreateAdmin && (
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-dark-900 mb-1">New admin</h2>
            <p className="text-gray-500 text-sm mb-4">
              You can create up to {registration.max} admins total ({registration.current} already created).
            </p>
            <form onSubmit={onRegister} className="space-y-4">
              <div>
                <label className="block text-sm text-dark-700 mb-1">Username</label>
                <input
                  value={registerData.username}
                  onChange={(event) => setRegisterData((prev) => ({ ...prev, username: event.target.value }))}
                  required
                  autoComplete="username"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-700 mb-1">Password</label>
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(event) => setRegisterData((prev) => ({ ...prev, password: event.target.value }))}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-700 mb-1">Confirm password</label>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(event) => setRegisterData((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <button
                type="submit"
                disabled={isRegistering}
                className="w-full bg-dark-900 text-white rounded-lg py-2.5 font-semibold hover:bg-dark-800 disabled:opacity-70"
              >
                {isRegistering ? 'Creating...' : 'Create admin & sign in'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminLogin;
