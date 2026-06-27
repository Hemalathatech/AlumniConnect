import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, MessageSquare, Check, X, Clock, Briefcase, Zap, Search, Eye } from 'lucide-react';

import { useSearchParams } from 'react-router-dom';
import ProfileModal from '../components/ProfileModal';

const Mentorship = () => {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [requestMessage, setRequestMessage] = useState('');
    const [selectedAlumni, setSelectedAlumni] = useState(searchParams.get('alumniId') || '');
    const [alumniList, setAlumniList] = useState([]);
    const [recommendations, setRecommendations] = useState([]);

    const [selectedProfileId, setSelectedProfileId] = useState(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    const openProfile = (id) => {
        setSelectedProfileId(id);
        setIsProfileModalOpen(true);
    };

    const fetchRecommendations = useCallback(async (config) => {
        try {
            const res = await axios.get('/api/mentorship/recommend', config);
            // Filter top 3 with decent score
            setRecommendations(res.data.filter(a => a.match_score > 0).slice(0, 3));
        } catch (err) {
            console.error("AI recommendation error:", err);
        }
    }, []);

    const fetchStudentData = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            // Fetch my requests
            const reqRes = await axios.get('/api/mentorship/student/status', config);
            setRequests(reqRes.data);

            // Fetch alumni list
            const alumniRes = await axios.get('/api/auth/alumni', config);
            setAlumniList(alumniRes.data);

            // Fetch AI recommendations
            fetchRecommendations(config);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [fetchRecommendations]);

    const fetchAlumniData = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const res = await axios.get('/api/mentorship/alumni/requests', config);
            setRequests(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (user?.role === 'student') {
            fetchStudentData();
        } else if (user?.role === 'alumni') {
            fetchAlumniData();
        }
    }, [user, fetchStudentData, fetchAlumniData]);

    const handleSendRequest = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.post('/api/mentorship/request', {
                alumni: selectedAlumni,
                message: requestMessage
            }, config);

            setMessage('Mentorship proposal transmitted successfully.');
            setSelectedAlumni('');
            setRequestMessage('');
            fetchStudentData();
        } catch (_err) {
            alert('Failed to transmit proposal');
        }
    };

    const handleResponse = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.put(`/api/mentorship/alumni/respond/${id}`, { status }, config);
            fetchAlumniData();
        } catch (_err) {
            alert('Failed to update status');
        }
    };

    if (loading) return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading Mentorship...</div>;

    const getStatusStyle = (status) => {
        switch (status) {
            case 'accepted': return 'bg-tertiary-container/30 text-tertiary';
            case 'rejected': return 'bg-error-container/30 text-error'; // Assuming error token
            case 'pending':
            default: return 'bg-surface-variant text-on-surface-variant';
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <h1 className="text-4xl font-display font-bold text-primary mb-12 tracking-tight">Mentorship Program</h1>

            {message && <div className="mb-8 p-4 bg-tertiary-container/40 text-tertiary font-medium rounded-2xl ring-1 ring-tertiary/20">{message}</div>}

            {user.role === 'student' && (
                <div className="grid xl:grid-cols-2 gap-10">
                    <div className="flex flex-col gap-10">
                        {/* Recommendation AI Section */}
                        {recommendations.length > 0 && (
                            <div className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 p-8 pt-10 rounded-3xl shadow-[0_20px_40px_-4px_rgba(6,21,66,0.1)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Zap className="h-48 w-48 text-white" />
                                </div>
                                <h2 className="text-2xl font-display font-bold mb-6 text-white flex items-center tracking-tight relative z-10">
                                    <div className="bg-white/20 p-2 rounded-xl mr-3 backdrop-blur-sm">
                                        <Zap className="h-5 w-5 text-white" />
                                    </div>
                                    Recommended Mentors
                                </h2>
                                <div className="space-y-4 relative z-10">
                                    {recommendations.map(rec => (
                                        <div key={rec._id} className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 hover:bg-white/20 transition-all">
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h3 className="font-display font-bold text-lg text-white">{rec.name}</h3>
                                                    <p className="text-sm text-primary-content/80 font-medium">{rec.currentRole} at {rec.currentCompany}</p>
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {rec.skills?.slice(0, 3).map(skill => (
                                                            <span key={skill} className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">{skill}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="text-right flex flex-col items-end">
                                                    <span className="text-xs font-bold uppercase tracking-widest text-tertiary bg-tertiary-container/30 px-3 py-1 rounded-full mb-3">{rec.match_score}% Match</span>
                                                    <button
                                                        onClick={() => setSelectedAlumni(rec._id)}
                                                        className="text-xs font-bold uppercase tracking-wide bg-white text-primary px-5 py-2 rounded-full hover:bg-primary-container hover:text-white transition-all shadow-sm"
                                                    >
                                                        Connect
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Connection Requests Status */}
                        <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10">
                            <h2 className="text-2xl font-display font-bold text-on-surface mb-6 tracking-tight flex items-center">
                                <MessageSquare className="h-5 w-5 mr-3 text-on-surface-variant" />
                                My Requests
                            </h2>
                            <div className="space-y-5">
                                {requests.map(req => (
                                    <div key={req._id} className="bg-surface-container p-5 rounded-2xl ring-1 ring-outline-variant/5">
                                        <div className="flex justify-between items-start mb-3 gap-4">
                                            <div>
                                                <p className="font-display font-bold text-on-surface">
                                                    {req.alumni?.name || 'Unknown Alumni'}
                                                </p>
                                            </div>
                                            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full whitespace-nowrap ${getStatusStyle(req.status)}`}>
                                                {req.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-on-surface-variant font-medium leading-relaxed italic border-l-2 border-outline-variant/20 pl-3">"{req.message}"</p>
                                        <div className="mt-4 pt-3 border-t border-outline-variant/5 text-xs font-bold uppercase tracking-widest text-on-surface-variant/50">
                                            Sent: {new Date(req.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    </div>
                                ))}
                                {requests.length === 0 && (
                                    <div className="text-center py-12 bg-surface-container-low rounded-2xl ring-1 ring-outline-variant/5 border-dashed">
                                        <Search className="mx-auto h-8 w-8 text-on-surface-variant/40 mb-3" />
                                        <p className="text-sm font-medium text-on-surface-variant">No active mentorship requests.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Request Form */}
                    <div>
                        <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 sticky top-12">
                            <h2 className="text-2xl font-display font-bold text-on-surface mb-4 tracking-tight">Request Mentorship</h2>
                            <p className="text-on-surface-variant font-medium mb-8">
                                Select a mentor and write a message about your goals.
                            </p>
                            <form onSubmit={handleSendRequest} className="space-y-6">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 block">Select Mentor</label>
                                    <select
                                        required
                                        className="bg-surface-container px-4 py-3.5 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0 appearance-none text-on-surface"
                                        value={selectedAlumni}
                                        onChange={e => setSelectedAlumni(e.target.value)}
                                    >
                                        <option value="" disabled className="text-on-surface-variant">-- Choose a Mentor --</option>
                                        {alumniList.map(alumni => (
                                            <option key={alumni._id} value={alumni._id} className="font-medium">
                                                {alumni.name} {alumni.currentCompany ? `(${alumni.currentRole} @ ${alumni.currentCompany})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 block">Message</label>
                                    <textarea
                                        required
                                        rows="5"
                                        className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0 resize-none placeholder:text-on-surface-variant/50 text-on-surface"
                                        value={requestMessage}
                                        onChange={e => setRequestMessage(e.target.value)}
                                        placeholder="Introduce yourself and explain why you're seeking mentorship..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={!selectedAlumni}
                                    className="w-full flex justify-center py-4 px-6 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide text-white bg-primary hover:bg-primary-container hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:hover:translate-y-0 mt-4"
                                >
                                    Send Request
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {user.role === 'alumni' && (
                <div>
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-display font-bold text-on-surface tracking-tight">Incoming Requests</h2>
                        <span className="bg-tertiary-container/30 text-tertiary text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                            {requests.filter(r => r.status === 'pending').length} Action Required
                        </span>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {requests.map(req => (
                            <div key={req._id} className="bg-surface-container-lowest rounded-3xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 overflow-hidden relative group">
                                <div className="p-8">
                                    <button 
                                        onClick={() => openProfile(req.student._id)}
                                        className="flex items-center mb-6 w-full text-left bg-transparent border-none p-0 focus:outline-none group/student hover:opacity-80 transition-opacity cursor-pointer"
                                    >
                                        <div className="h-14 w-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary font-display font-bold text-xl shadow-sm group-hover/student:bg-primary-container group-hover/student:text-on-primary-container transition-colors">
                                            {req.student?.name?.[0] || '?'}
                                        </div>
                                        <div className="ml-4 overflow-hidden flex-1">
                                            <div className="flex items-center justify-between">
                                                <p className="text-lg font-display font-bold text-on-surface truncate tracking-tight">
                                                    {req.student?.name || 'Unknown Student'}
                                                </p>
                                                <Eye className="h-4 w-4 text-on-surface-variant opacity-0 group-hover/student:opacity-100 transition-opacity" />
                                            </div>
                                            <p className="text-sm font-medium text-on-surface-variant truncate">{req.student?.email}</p>
                                        </div>
                                    </button>

                                    <div className="bg-surface-container px-4 py-3.5 rounded-2xl mb-6 relative group-hover:bg-surface-container-high transition-colors">
                                        <MessageSquare className="absolute top-4 right-4 h-4 w-4 text-on-surface-variant/30" />
                                        <p className="text-on-surface-variant font-medium text-sm leading-relaxed pr-6">"{req.message}"</p>
                                    </div>

                                    <div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
                                        <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/70 flex items-center">
                                            <Clock className="h-3.5 w-3.5 mr-1.5" />
                                            {new Date(req.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </div>

                                        {req.status === 'pending' ? (
                                            <div className="flex space-x-3">
                                                <button
                                                    onClick={() => openProfile(req.student._id)}
                                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all focus:outline-none"
                                                    title="View Profile"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleResponse(req._id, 'accepted')}
                                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-tertiary-container/30 text-tertiary hover:bg-tertiary hover:text-white transition-all focus:outline-none"
                                                    title="Accept Request"
                                                >
                                                    <Check className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleResponse(req._id, 'rejected')}
                                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant hover:bg-red-500 hover:text-white transition-all focus:outline-none"
                                                    title="Reject Request"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={() => openProfile(req.student._id)}
                                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant transition-all focus:outline-none"
                                                    title="View Profile"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <span className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full ${getStatusStyle(req.status)}`}>
                                                    {req.status}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {requests.length === 0 && (
                        <div className="text-center py-24 bg-surface-container-lowest rounded-3xl ring-1 ring-outline-variant/10 mt-6">
                            <UserIcon className="mx-auto h-12 w-12 text-on-surface-variant/30 mb-4" />
                            <h3 className="text-xl font-display font-bold text-on-surface mb-2 tracking-tight">No Mentorship Requests</h3>
                            <p className="text-on-surface-variant font-medium">You haven't received any requests from students yet.</p>
                        </div>
                    )}
                </div>
            )}

            <ProfileModal
                userId={selectedProfileId}
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />
        </div>
    );
};

export default Mentorship;
