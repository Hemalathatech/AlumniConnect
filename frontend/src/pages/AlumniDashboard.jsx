import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Briefcase, HandHeart, Calendar, Users, BookOpen } from 'lucide-react';

const AlumniDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        studentsMentored: 0,
        jobsPosted: 0,
        totalDonations: 0
    });

    const fetchStats = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/auth/stats', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(res.data);
        } catch (error) {
            console.error("Failed to fetch stats", error);
        }
    }, []);

    useEffect(() => {
        setTimeout(fetchStats, 0);
    }, [fetchStats]);

    return (
        <div className="space-y-8 font-body mb-12">
            <div className="bg-surface-container-low rounded-3xl p-10 pt-16 -mt-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
                <h1 className="text-4xl font-display font-bold text-primary tracking-tight relative z-10">Welcome back, {user?.name?.split(' ')[0] || 'Alumnus'}!</h1>
                <p className="text-lg text-on-surface-variant mt-2 font-medium max-w-2xl relative z-10">Thank you for being a valued part of our alumni community. Let's build the future together.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-0">
                <Link to="/mentorship" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                            <Users className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Mentor Students</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Shape the next generation</p>
                        </div>
                    </div>
                </Link>

                <Link to="/jobs" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-surface-tint/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-surface-tint/20 transition-colors">
                            <Briefcase className="h-7 w-7 text-surface-tint" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Post a Job</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Recruit verified talent</p>
                        </div>
                    </div>
                </Link>

                <Link to="/donations" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-primary-container/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
                            <HandHeart className="h-7 w-7 text-primary-container" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Give Back</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Support the institution</p>
                        </div>
                    </div>
                </Link>

                <Link to="/events" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-tertiary-container/20 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-tertiary-container/30 transition-colors">
                            <Calendar className="h-7 w-7 text-tertiary" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Alumni Events</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Networking & Reunions</p>
                        </div>
                    </div>
                </Link>

                <Link to="/directory" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group flex flex-col h-full justify-between">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-primary/5 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                            <BookOpen className="h-7 w-7 text-on-surface" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Directory</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Find & connect with peers</p>
                        </div>
                    </div>
                </Link>

                <Link to="/profile" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group flex flex-col justify-between h-full">
                    <div className="flex flex-col space-y-4">
                        <div className="flex justify-between items-start">
                            <div className="bg-on-surface-variant/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-on-surface-variant/20 transition-colors">
                                <BookOpen className="h-7 w-7 text-on-surface" />
                            </div>
                            {stats.profileCompletion !== undefined && (
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${stats.profileCompletion === 100 ? 'bg-primary/10 text-primary' : 'bg-tertiary/10 text-tertiary'}`}>
                                    {stats.profileCompletion}%
                                </span>
                            )}
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Update Profile</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">
                                {stats.profileCompletion === 100 ? 'Profile complete!' : 'Complete your profile'}
                            </p>
                        </div>
                    </div>
                    {stats.profileCompletion !== undefined && (
                        <div className="mt-6">
                            <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                                <div className={`h-1.5 rounded-full transition-all duration-1000 ${stats.profileCompletion === 100 ? 'bg-primary' : 'bg-tertiary'}`} style={{ width: `${stats.profileCompletion}%` }}></div>
                            </div>
                        </div>
                    )}
                </Link>
            </div>

            <div className="bg-surface-container-low rounded-3xl p-10 relative overflow-hidden mx-4 sm:mx-0">
                <h2 className="text-2xl font-display font-bold text-on-surface mb-8 tracking-tight">Your Institutional Impact</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
                        <div className="text-5xl font-display font-bold text-primary">{stats.studentsMentored}</div>
                        <div className="text-on-surface-variant font-medium text-sm mt-3 uppercase tracking-widest">Students Mentored</div>
                    </div>
                    <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
                        <div className="text-5xl font-display font-bold text-surface-tint">{stats.jobsPosted}</div>
                        <div className="text-on-surface-variant font-medium text-sm mt-3 uppercase tracking-widest">Jobs Posted</div>
                    </div>
                    <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
                        <div className="text-5xl font-display font-bold text-primary-container">₹{stats.totalDonations}</div>
                        <div className="text-on-surface-variant font-medium text-sm mt-3 uppercase tracking-widest">Total Donations</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniDashboard;
