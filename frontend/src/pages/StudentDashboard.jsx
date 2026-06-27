import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { BookOpen, Briefcase, Calendar, UserPlus, Star, Sparkles, ChevronRight, Target } from 'lucide-react';

const JobRecCard = ({ rec, userSkills = [] }) => {
    const [showReason, setShowReason] = useState(false);
    
    // Normalize user skills for comparison
    const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim());
    
    const hasSkill = (reqSkill) => {
        const normalizedReq = reqSkill.toLowerCase().trim();
        return normalizedUserSkills.some(userSkill => 
            normalizedReq.includes(userSkill) || userSkill.includes(normalizedReq)
        );
    };

    return (
        <div className="bg-surface-container rounded-2xl p-6 hover:bg-surface-container-high transition-all group/card border border-transparent hover:border-primary/10">
            <div className="flex justify-between items-start mb-4">
                <div className="bg-surface-container-high p-3 rounded-xl group-hover/card:bg-primary/10 transition-colors">
                    <Target className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-lg">
                    {rec.match_score > 0 ? `${rec.match_score}% Match` : 'Suggested'}
                </span>
            </div>
            <h3 className="font-display font-bold text-lg text-on-surface mb-2">{rec.role}</h3>
            
            <button 
                onClick={() => setShowReason(!showReason)}
                className="text-xs font-bold uppercase tracking-widest text-primary mb-4 hover:underline flex items-center"
            >
                {showReason ? 'Hide Reason' : 'Why this match?'}
            </button>
            
            {showReason && (
                <div className="bg-primary/5 p-3 rounded-xl mb-4 border border-primary/10">
                    <p className="text-sm text-on-surface-variant leading-relaxed">{rec.explanation}</p>
                </div>
            )}
            
            <div>
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/70 mb-2">Key Skills Needed</p>
                <div className="flex flex-wrap gap-1.5">
                    {rec.required_skills.map((skill, i) => {
                        const matched = hasSkill(skill);
                        return (
                            <span key={i} className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${matched ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                                {skill} {matched && '✓'}
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const MentorRecCard = ({ alumni }) => {
    const [showReason, setShowReason] = useState(false);
    return (
        <div className="group/item flex flex-col p-4 bg-surface-container rounded-2xl hover:bg-surface-container-high transition-colors mb-3">
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-display font-bold text-on-surface text-lg truncate max-w-[180px]">{alumni.name || (alumni._doc && alumni._doc.name) || 'Alumni Mentor'}</p>
                    <button onClick={() => setShowReason(!showReason)} className="text-[10px] font-bold uppercase tracking-wider text-primary mt-1 hover:underline">
                         {showReason ? 'Hide Reason' : 'Why this match?'}
                    </button>
                </div>
                <div className="text-right flex flex-col items-end">
                    <div className="text-xs font-bold uppercase tracking-wider text-surface-tint mb-1 bg-surface-tint/10 px-2 py-0.5 rounded">{alumni.match_score > 0 ? `${alumni.match_score}% Match` : ''}</div>
                    <Link to={`/mentorship?alumniId=${alumni._id}`} className="text-sm text-primary font-bold hover:text-primary-container inline-flex items-center">
                        Request <span className="ml-1 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all">&rarr;</span>
                    </Link>
                </div>
            </div>
            {showReason && (
                <div className="mt-3 p-3 bg-primary/5 rounded-xl text-sm text-on-surface-variant border border-primary/10 leading-relaxed">
                    This mentor was recommended because their professional experience and skills closely align with your profile interests.
                </div>
            )}
        </div>
    );
};

const StudentDashboard = () => {
    const { user } = useAuth();
    const [recommendations, setRecommendations] = useState([]);
    const [loadingRecs, setLoadingRecs] = useState(true);
    const [stats, setStats] = useState({ mentorsCount: 0 });
    const [latestJobs, setLatestJobs] = useState([]);
    const [loadingJobs, setLoadingJobs] = useState(true);
    const [jobRecs, setJobRecs] = useState([]);
    const [loadingJobRecs, setLoadingJobRecs] = useState(true);
    const [mentorshipRequests, setMentorshipRequests] = useState([]);
    const [loadingRequests, setLoadingRequests] = useState(true);

    useEffect(() => {
        if (user) {
            fetchRecommendations();
            fetchStats();
            fetchLatestJobs();
            fetchJobRecommendations();
            fetchMentorshipRequests();
        }
    }, [user]);

    const fetchMentorshipRequests = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/mentorship/student/status', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMentorshipRequests(res.data);
        } catch (error) {
            console.error("Failed to fetch mentorship requests", error);
        } finally {
            setLoadingRequests(false);
        }
    };

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/auth/stats', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(res.data);
        } catch (error) {
            console.error("Failed to fetch stats", error);
        }
    };

    const fetchLatestJobs = async () => {
        try {
            const res = await axios.get('/api/jobs');
            setLatestJobs(res.data.slice(0, 3)); // Latest 3
        } catch (error) {
            console.error("Failed to fetch jobs", error);
        } finally {
            setLoadingJobs(false);
        }
    };

    const fetchRecommendations = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/mentorship/recommend', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRecommendations(res.data.slice(0, 3)); // Top 3
        } catch (error) {
            console.error("Failed to fetch recommendations", error);
        } finally {
            setLoadingRecs(false);
        }
    };

    const fetchJobRecommendations = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/mentorship/recommend/jobs', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setJobRecs(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch job recommendations", error);
        } finally {
            setLoadingJobRecs(false);
        }
    };

    return (
        <div className="space-y-8 font-body mb-12">
            <div className="bg-surface-container-low rounded-3xl p-10 pt-16 -mt-8 relative overflow-hidden text-center sm:text-left">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-tertiary/5 rounded-full blur-[80px] pointer-events-none" />
                <h1 className="text-4xl font-display font-bold text-primary tracking-tight relative z-10">Welcome to your network, {user?.name?.split(' ')[0] || 'Student'}</h1>
                <p className="text-lg text-on-surface-variant mt-2 font-medium max-w-2xl relative z-10 mx-auto sm:mx-0">Here are some opportunities and connections to help build your career.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-0">
                <Link to="/mentorship" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                            <UserPlus className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">
                                {stats.mentorsCount > 0 ? `${stats.mentorsCount} Active Mentors` : 'Find a Mentor'}
                            </h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">{stats.mentorsCount > 0 ? 'View connections' : 'Connect with alumni'}</p>
                        </div>
                    </div>
                </Link>

                <Link to="/jobs" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-surface-tint/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-surface-tint/20 transition-colors">
                            <Briefcase className="h-7 w-7 text-surface-tint" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Jobs & Internships</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Explore opportunities</p>
                        </div>
                    </div>
                </Link>

                <Link to="/events" className="bg-surface-container-lowest p-8 rounded-3xl hover:bg-surface-container transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] hover:-translate-y-1 ring-1 ring-outline-variant/10 group">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-tertiary-container/20 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-tertiary-container/30 transition-colors">
                            <Calendar className="h-7 w-7 text-tertiary" />
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg text-on-surface">Upcoming Events</h3>
                            <p className="text-sm text-on-surface-variant font-medium mt-1">Register now</p>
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

            {/* Recommended Section - AI Powered */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-0">
                <div className="bg-surface-container-lowest rounded-3xl p-8 relative overflow-hidden group shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10" />
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-display font-bold text-on-surface flex items-center tracking-tight">
                            <Star className="h-5 w-5 text-tertiary mr-2.5" /> Recommended Mentors
                        </h2>
                        <span className="text-xs font-bold uppercase tracking-widest bg-primary/10 text-primary px-3 py-1.5 rounded-full">AI Match</span>
                    </div>

                    <div className="space-y-6">
                        {loadingRecs ? (
                            <p className="text-on-surface-variant text-sm font-medium italic animate-pulse">Loading matches...</p>
                        ) : recommendations.length > 0 ? (
                            recommendations.map(alumni => (
                                <MentorRecCard key={alumni._id} alumni={alumni} />
                            ))
                        ) : (
                            <p className="text-on-surface-variant text-sm font-medium bg-surface-container p-4 rounded-xl">Complete your profile interests to see mentor matches.</p>
                        )}
                    </div>
                    <div className="mt-8 pt-6 border-t border-outline-variant/15">
                        <Link to="/directory" className="text-primary hover:text-primary-container text-sm font-bold uppercase tracking-wide inline-flex items-center transition-colors">
                            Explore full directory <span className="ml-1.5">&rarr;</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10">
                    <h2 className="text-xl font-display font-bold text-on-surface mb-8 tracking-tight">Exclusive Opportunities</h2>
                    <div className="space-y-4">
                        {loadingJobs ? (
                            <p className="text-on-surface-variant text-sm font-medium italic animate-pulse">Curating opportunities...</p>
                        ) : latestJobs.length > 0 ? (
                            latestJobs.map(job => (
                                <div key={job._id} className="p-4 bg-surface-container rounded-2xl hover:bg-surface-container-high transition-colors group/job relative">
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="min-w-0">
                                            <p className="font-display font-bold text-on-surface truncate group-hover/job:text-primary transition-colors">{job.title}</p>
                                            <p className="text-sm font-medium text-on-surface-variant mt-1 truncate">{job.company} <span className="text-outline-variant mx-1">•</span> {job.location}</p>
                                        </div>
                                        <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${job.jobType === 'govt' ? 'bg-error/10 text-error' : 'bg-surface-tint/10 text-surface-tint'}`}>
                                            {job.jobType === 'govt' ? 'Govt' : 'Private'}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-on-surface-variant text-sm font-medium bg-surface-container p-4 rounded-xl">No new jobs posted yet.</p>
                        )}
                    </div>
                    <div className="mt-8 pt-6 border-t border-outline-variant/15">
                        <Link to="/jobs" className="text-primary hover:text-primary-container text-sm font-bold uppercase tracking-wide inline-flex items-center transition-colors">
                            View all listings <span className="ml-1.5">&rarr;</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mentorship Status Tracking */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 px-4 sm:px-8 mx-4 sm:mx-0">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-display font-bold text-on-surface flex items-center tracking-tight">
                        <UserPlus className="h-5 w-5 text-surface-tint mr-2.5" /> Mentorship Requests Status
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {loadingRequests ? (
                        <p className="text-on-surface-variant text-sm font-medium italic animate-pulse">Loading requests...</p>
                    ) : mentorshipRequests.length > 0 ? (
                        mentorshipRequests.map(req => (
                            <div key={req._id} className="flex justify-between items-center p-5 bg-surface-container rounded-2xl hover:bg-surface-container-high transition-colors">
                                <div>
                                    <p className="font-display font-bold text-on-surface">{req.alumni?.name || 'Unknown Alumni'}</p>
                                    <p className="text-xs font-medium text-on-surface-variant mt-1">{new Date(req.createdAt).toLocaleDateString()}</p>
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${
                                    req.status === 'accepted' ? 'bg-primary/10 text-primary' : 
                                    req.status === 'rejected' ? 'bg-error/10 text-error' : 
                                    'bg-surface-tint/10 text-surface-tint'
                                }`}>
                                    {req.status}
                                </span>
                            </div>
                        ))
                    ) : (
                        <p className="text-on-surface-variant text-sm font-medium bg-surface-container p-4 rounded-xl col-span-full">You haven't sent any mentorship requests yet.</p>
                    )}
                </div>
            </div>

            {/* AI Career Suggestions */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 relative overflow-hidden group shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 px-4 sm:px-8 mx-4 sm:mx-0">
                <div className="absolute top-0 left-0 w-40 h-40 bg-primary/5 rounded-br-[100px] -z-10" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-xl font-display font-bold text-on-surface flex items-center tracking-tight">
                            <Sparkles className="h-5 w-5 text-primary mr-2.5" /> Career Insights & Roles
                        </h2>
                        <p className="text-sm text-on-surface-variant font-medium mt-1">AI suggestions based on your skills and department</p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest bg-primary-container text-on-primary-container px-3 py-1.5 rounded-full inline-flex w-max">AI Matched Roles</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loadingJobRecs ? (
                        <p className="text-on-surface-variant text-sm font-medium italic animate-pulse p-4">Analyzing your profile for career matches...</p>
                    ) : jobRecs && jobRecs.length > 0 ? (
                        jobRecs.map((rec, index) => (
                            <JobRecCard key={index} rec={rec} userSkills={user?.skills || []} />
                        ))
                    ) : (
                        <div className="col-span-full bg-surface-container p-6 rounded-2xl text-center">
                            <p className="text-on-surface-variant text-sm font-medium">Please add more skills and interests to your profile to get personalized AI career recommendations.</p>
                            <Link to="/profile" className="inline-block mt-4 px-5 py-2 bg-primary text-white rounded-full text-sm font-bold uppercase tracking-wide hover:bg-primary-container transition-colors">Update Profile</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
