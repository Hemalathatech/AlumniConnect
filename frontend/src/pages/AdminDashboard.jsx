import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Trash2, Shield, User, DollarSign, Briefcase, IndianRupee, Upload, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [mentorships, setMentorships] = useState([]);
    const [donations, setDonations] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('users');
    const [userRoleFilter, setUserRoleFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const [jobTypeFilter, setJobTypeFilter] = useState('All');

    const fetchData = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            if (activeTab === 'users' || activeTab === 'overview') {
                const res = await axios.get('/api/admin/users', config);
                setUsers(res.data);
            }
            if (activeTab === 'mentorships' || activeTab === 'overview') {
                const res = await axios.get('/api/admin/mentorships', config);
                setMentorships(res.data);
            }
            if (activeTab === 'donations' || activeTab === 'overview') {
                const res = await axios.get('/api/donations/all', config);
                setDonations(res.data.data);
            }
            
            const statsRes = await axios.get('/api/admin/stats', config);
            setStats(statsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [activeTab]);

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchData();
        }
    }, [user, fetchData]);

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you certain you wish to delete this user?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.delete(`/api/admin/users/${id}`, config);
            fetchData();
        } catch (_err) {
            alert('Failed to delete user');
        }
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const text = e.target.result;
                const lines = text.split('\n');
                if (lines.length < 2) return alert("CSV is empty or invalid format.");
                const headers = lines[0].split(',').map(h => h.trim());
                const data = lines.slice(1).filter(l => l.trim()).map(line => {
                    const values = line.split(',');
                    const obj = {};
                    headers.forEach((h, i) => obj[h] = values[i]?.trim());
                    return obj;
                });
                try {
                    const token = localStorage.getItem('token');
                    await axios.post('/api/admin/users/bulk-import', data, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    fetchData();
                    alert("Bulk import completed successfully.");
                } catch (error) {
                    console.error("Bulk import failed", error);
                    alert("Failed to import CSV data.");
                }
            };
            reader.readAsText(file);
        }
        event.target.value = ''; // Reset input
    };

    if (loading) return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading Admin Dashboard...</div>;
    if (user.role !== 'admin') return <div className="p-10 text-center font-display font-bold text-error text-xl">Access Denied</div>;

    const tabs = [
        { id: 'users', label: 'Users', icon: User },
        { id: 'mentorships', label: 'Mentorship Requests', icon: Briefcase },
        { id: 'donations', label: 'Donations', icon: IndianRupee },
    ];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'accepted':
            case 'completed': return 'bg-tertiary-container/30 text-tertiary';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'pending':
            default: return 'bg-surface-variant text-on-surface-variant';
        }
    };

    const filteredUsers = users.filter(u => {
        if (userRoleFilter !== 'all' && u.role !== userRoleFilter) return false;
        if (departmentFilter !== 'All' && (!u.department || u.department.toLowerCase() !== departmentFilter.toLowerCase())) return false;
        if (userRoleFilter === 'alumni' && jobTypeFilter !== 'All') {
            if (jobTypeFilter === 'govt' && u.jobType !== 'govt') return false;
            if (jobTypeFilter === 'private' && u.jobType !== 'private') return false;
        }
        return true;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <h1 className="text-4xl font-display font-bold text-primary mb-10 tracking-tight flex items-center">
                <Shield className="h-10 w-10 mr-4 text-tertiary" /> Admin Dashboard
            </h1>

            {/* Stats Overview */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div className="bg-surface-container-lowest p-8 rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] text-center hover:-translate-y-1 transition-all duration-300">
                        <div className="text-4xl font-display font-bold text-primary">{stats.totalUsers}</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mt-2">Total Users</div>
                    </div>
                    <div className="bg-surface-container-lowest p-8 rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] text-center hover:-translate-y-1 transition-all duration-300">
                        <div className="text-4xl font-display font-bold text-tertiary">{stats.totalAlumni}</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mt-2">Total Alumni</div>
                    </div>
                    <div className="bg-surface-container-lowest p-8 rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] text-center hover:-translate-y-1 transition-all duration-300">
                        <div className="text-4xl font-display font-bold text-primary-container">{stats.totalMentorships}</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mt-2">Mentorship Requests</div>
                    </div>
                    <div className="bg-surface-container-lowest p-8 rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] text-center hover:-translate-y-1 transition-all duration-300">
                        <div className="text-4xl font-display font-bold text-surface-tint">{stats.totalJobs}</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mt-2">Total Jobs</div>
                    </div>
                </div>
            )}

            <div className="mb-10 overflow-x-auto pb-4 hide-scrollbar">
                <div className="flex space-x-2 bg-surface-container-low p-2 rounded-2xl w-max ring-1 ring-outline-variant/10">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                    activeTab === tab.id
                                        ? 'bg-surface-container-lowest shadow-[0_4px_12px_rgba(6,21,66,0.05)] text-primary ring-1 ring-outline-variant/5'
                                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                                }`}
                            >
                                <Icon className="h-4 w-4 mr-2" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {activeTab === 'users' && (
                <div className="bg-surface-container-lowest rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] overflow-hidden">
                    <div className="p-6 flex flex-col md:flex-row md:justify-between md:items-center border-b border-outline-variant/5 bg-surface-container/30 gap-4">
                        <h2 className="text-xl font-display font-bold text-on-surface">Registered Users</h2>
                        
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative">
                                <select 
                                    className="appearance-none pl-4 pr-10 py-2.5 bg-surface-container hover:bg-surface-container-high rounded-xl text-sm font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all border-0 shadow-sm cursor-pointer"
                                    value={userRoleFilter}
                                    onChange={(e) => setUserRoleFilter(e.target.value)}
                                >
                                    <option value="all">All Roles</option>
                                    <option value="student">Students</option>
                                    <option value="alumni">Alumni</option>
                                    <option value="admin">Admins</option>
                                </select>
                                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant pointer-events-none" />
                            </div>

                            <div className="relative">
                                <select 
                                    className="appearance-none pl-4 pr-10 py-2.5 bg-surface-container hover:bg-surface-container-high rounded-xl text-sm font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all border-0 shadow-sm uppercase tracking-wider cursor-pointer"
                                    value={departmentFilter}
                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                >
                                    <option value="All">All Depts</option>
                                    <option value="CSE">CSE</option>
                                    <option value="ECE">ECE</option>
                                    <option value="EEE">EEE</option>
                                    <option value="MECH">MECH</option>
                                    <option value="IT">IT</option>
                                </select>
                                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant pointer-events-none" />
                            </div>

                            {userRoleFilter === 'alumni' && (
                                <div className="relative">
                                    <select 
                                        className="appearance-none pl-4 pr-10 py-2.5 bg-surface-container hover:bg-surface-container-high rounded-xl text-sm font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all border-0 shadow-sm cursor-pointer"
                                        value={jobTypeFilter}
                                        onChange={(e) => setJobTypeFilter(e.target.value)}
                                    >
                                        <option value="All">All Sectors</option>
                                        <option value="govt">Government</option>
                                        <option value="private">Private</option>
                                    </select>
                                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant pointer-events-none" />
                                </div>
                            )}
                            
                            <label className="cursor-pointer bg-primary text-white hover:bg-primary-container px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center transition-all shadow-sm hover:-translate-y-0.5">
                                <Upload className="h-4 w-4 mr-2" />
                                Upload CSV
                                <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
                            </label>
                        </div>
                    </div>
                    <ul className="divide-y divide-outline-variant/5">
                        {filteredUsers.length === 0 ? (
                            <li className="px-8 py-12 text-center text-on-surface-variant font-medium">
                                No users found matching these filters.
                            </li>
                        ) : (
                            filteredUsers.map(u => (
                                <li key={u._id} className="px-8 py-5 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
                                <div className="flex items-center">
                                    <div className="h-12 w-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0">
                                        <User className="h-5 w-5" />
                                    </div>
                                    <div className="ml-5">
                                        <div className="text-lg font-display font-bold text-on-surface tracking-tight flex items-center flex-wrap gap-2">
                                            {u.name}
                                            {u.department && <span className="text-xs px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-md font-bold uppercase tracking-wider">{u.department}</span>}
                                            {u.role === 'alumni' && u.jobType && (
                                                <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-widest ${u.jobType === 'govt' ? 'bg-primary/10 text-primary' : 'bg-surface-tint/10 text-surface-tint'}`}>
                                                    {u.jobType === 'govt' ? 'Govt' : 'Private'}
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-sm font-medium text-on-surface-variant">{u.email}</div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6">
                                    <span className={`px-4 py-1.5 inline-flex text-xs font-bold uppercase tracking-widest rounded-full ${u.role === 'admin' ? 'bg-primary/10 text-primary ring-1 ring-primary/20' :
                                        u.role === 'alumni' ? 'bg-tertiary-container/30 text-tertiary' :
                                            'bg-surface-container-highest text-on-surface-variant'
                                        }`}>
                                        {u.role}
                                    </span>
                                    {u.role !== 'admin' && (
                                        <button
                                            onClick={() => handleDeleteUser(u._id)}
                                            className="h-10 w-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-red-50 hover:text-red-600 transition-colors focus:outline-none"
                                            title="Delete User"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))
                        )}
                    </ul>
                </div>
            )}

            {activeTab === 'mentorships' && (
                <div className="bg-surface-container-lowest rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] overflow-hidden">
                    <ul className="divide-y divide-outline-variant/5">
                        {mentorships.map(m => (
                            <li key={m._id} className="px-8 py-6 hover:bg-surface-container-low transition-colors">
                                <div className="flex justify-between items-start gap-6">
                                    <div>
                                        <div className="text-lg font-display font-bold text-primary flex items-center flex-wrap gap-2 tracking-tight">
                                            <span>{m.student?.name || 'Unknown Candidate'}</span>
                                            <span className="text-sm font-medium text-on-surface-variant/50 font-body">requested</span>
                                            <span className="text-tertiary">{m.alumni?.name || 'Unknown Advisor'}</span>
                                        </div>
                                        <p className="mt-3 text-sm font-medium text-on-surface-variant leading-relaxed border-l-2 border-outline-variant/20 pl-4 italic max-w-2xl">"{m.message}"</p>
                                    </div>
                                    <span className={`px-4 py-1.5 inline-flex text-xs font-bold uppercase tracking-widest rounded-full whitespace-nowrap ${getStatusStyle(m.status)}`}>
                                        {m.status}
                                    </span>
                                </div>
                            </li>
                        ))}
                        {mentorships.length === 0 && <li className="px-8 py-12 text-center text-on-surface-variant font-medium">No mentorship requests found.</li>}
                    </ul>
                </div>
            )}

            {activeTab === 'donations' && (
        <div className="bg-surface-container-lowest rounded-3xl ring-1 ring-outline-variant/10 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] overflow-hidden overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-surface-container-low border-b border-outline-variant/10">
                            <tr>
                                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Donor</th>
                                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Amount</th>
                                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Campaign</th>
                                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Date</th>
                                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5 leading-relaxed">
                            {donations && donations.map(d => (
                                <tr key={d._id} className="hover:bg-surface-container-low transition-colors group">
                                    <td className="px-8 py-5 whitespace-nowrap">
                                        <div className="text-base font-display font-bold text-on-surface tracking-tight">
                                            {d.donor?.name || 'Anonymous'}
                                        </div>
                                        <div className="text-sm font-medium text-on-surface-variant mt-1">{d.donor?.email}</div>
                                    </td>
                                    <td className="px-8 py-5 whitespace-nowrap text-lg font-bold text-tertiary tracking-tight">
                                        ₹{d.amount?.toLocaleString()}
                                    </td>
                                    <td className="px-8 py-5 whitespace-nowrap text-sm font-medium text-on-surface-variant">
                                        {d.campaign}
                                    </td>
                                    <td className="px-8 py-5 whitespace-nowrap text-sm font-medium text-on-surface-variant">
                                        {new Date(d.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-5 whitespace-nowrap">
                                        <span className={`px-4 py-1.5 inline-flex text-xs font-bold uppercase tracking-widest rounded-full ${getStatusStyle(d.status)}`}>
                                            {d.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {(!donations || donations.length === 0) && (
                                <tr>
                                    <td colSpan="5" className="px-8 py-12 text-center text-on-surface-variant font-medium">No donations found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
