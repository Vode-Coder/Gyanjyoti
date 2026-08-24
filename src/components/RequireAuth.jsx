import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PageHeader, Card } from './ui';
import { Lock, ShieldAlert } from 'lucide-react';

export function RequireAuth({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-slate-400">
        <div className="inline-block w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p>Verifying authentication session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <PageHeader
          badge="Access Denied"
          title="Restricted Area"
          description="Your current user role does not have permission to view this section."
        />
        <Card className="p-8 text-center mt-6">
          <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Unauthorized Access</h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
            This module is restricted to authorized personnel ({allowedRoles.join(', ')}). Your account role is <strong className="text-amber-500">{user.role}</strong>.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
          >
            Return to Homepage
          </a>
        </Card>
      </div>
    );
  }

  return children;
}
