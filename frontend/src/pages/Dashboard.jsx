import { useAuth } from '../context/AuthContext';
import StudentDashboard from './StudentDashboard';
import AlumniDashboard from './AlumniDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading...</div>;
    }

    if (!user) {
        return <div className="p-10 text-center font-medium text-on-surface-variant">Please login to view dashboard.</div>;
    }

    switch (user.role) {
        case 'student':
            return <StudentDashboard />;
        case 'alumni':
            return <AlumniDashboard />;
        case 'admin':
            return <AdminDashboard />;
        default:
            return <div className="p-10 text-center font-medium text-error">Unknown user role: {user.role}</div>;
    }
};

export default Dashboard;
