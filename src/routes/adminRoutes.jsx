import AdminLayout from '../layouts/AdminLayout.jsx';
import Dashboard from '../admin/Dashboard.jsx';
import ManageServices from '../admin/ManageServices.jsx';
import ManageMasters from '../admin/ManageMasters.jsx';
import ManageAppointments from '../admin/ManageAppointments.jsx';
import ManageUsers from '../admin/ManageUsers.jsx';
import ManageReviews from '../admin/ManageReviews.jsx';
import Settings from '../admin/Settings.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

const adminRoutes = [
  {
    path: '/admin/dashboard',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <Dashboard />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/services',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <ManageServices />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/masters',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <ManageMasters />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/appointments',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <ManageAppointments />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/users',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <ManageUsers />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/reviews',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <ManageReviews />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/settings',
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout>
          <Settings />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
];

export default adminRoutes;