import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProfileModal from '../components/ProfileModal';

const Directory = () => {
    const [alumni, setAlumni] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    
    const [selectedProfileId, setSelectedProfileId] = useState(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    const openProfile = (id) => {
        setSelectedProfileId(id);
        setIsProfileModalOpen(true);
    };

    useEffect(() => {
        fetchAlumni();
    }, []);

    const fetchAlumni = async () => {
        try {
            console.log('[Frontend] Starting fetchAlumni...');
            const token = localStorage.getItem('token');
            console.log('[Frontend] Token exists:', !!token);

            const url = '/api/auth/alumni';
            console.log('[Frontend] Fetching alumni from:', url);

            const res = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log('[Frontend] Alumni data received:', res.data);
            console.log(`[Frontend] Found ${res.data?.length || 0} alumni.`);

            setAlumni(res.data || []);
            console.log(`[Frontend] Successfully set ${res.data?.length || 0} alumni in state.`);
        } catch (error) {
            console.error('[Frontend Error] Fetching alumni failed:', error.response?.data || error.message);
            setAlumni([]);
        } finally {
            setLoading(false);
        }
    };

    const filteredAlumni = (alumni || []).filter(a => {
        const name = a?.name || "";
        const search = searchTerm?.toLowerCase() || "";
        const company = a?.currentCompany || "";
        const role = a?.currentRole || "";
        const dept = a?.department || "";
        const major = a?.major || "";
        const skills = (a?.skills || []).join(" ");

        return (
            name.toLowerCase().includes(search) ||
            company.toLowerCase().includes(search) ||
            role.toLowerCase().includes(search) ||
            dept.toLowerCase().includes(search) ||
            major.toLowerCase().includes(search) ||
            skills.toLowerCase().includes(search)
        );
    });

    return (
        <div className="min-h-screen bg-surface font-body text-on-surface">
            {/* Header section leveraging Tonal Layering and Manrope Display */}
            <div className="bg-surface-container-low pt-24 pb-20 px-4 sm:px-6 lg:px-8 border-b border-outline-variant/10">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-display font-bold text-primary tracking-tight mb-6">
                        Alumni Directory
                    </h1>
                    <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                        Connect with fellow graduates, explore career paths, and expand your network.
                    </p>
                    <div className="mt-8 flex justify-center items-center gap-2">
                        <span className="h-px w-12 bg-outline-variant/30"></span>
                        <span className="text-sm font-semibold text-primary uppercase tracking-widest px-4 py-1.5 bg-primary/5 rounded-full">
                            {alumni?.filter(a => a.isRegistered).length || 0} Verified Members
                        </span>
                        <span className="h-px w-12 bg-outline-variant/30"></span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-12 relative z-10">
                {/* Search Bar - Glassmorphic / Tonal */}
                <div className="max-w-3xl mx-auto mb-16 relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                    </div>
                    <input
                        type="text"
                        className="w-full pl-14 pr-6 py-5 bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-2xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.06)] placeholder-on-surface-variant font-medium text-lg transition-all"
                        placeholder="Search by name, company, domain, or skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-pulse flex flex-col items-center">
                            <div className="h-12 w-12 rounded-full border-4 border-outline-variant/20 border-t-primary animate-spin"></div>
                            <p className="mt-4 text-on-surface-variant font-medium">Loading directory...</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredAlumni.map((person, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                key={person._id} 
                                className="bg-surface-container-lowest rounded-3xl p-8 hover:bg-surface-container-low transition-colors duration-300 relative overflow-hidden group border border-outline-variant/10 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(6,21,66,0.12)]"
                            >
                                {/* Decorative Gradient Blur */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                <div className="flex items-start gap-5">
                                    <div className="flex-shrink-0 w-16 h-16 bg-surface-container-highest rounded-2xl flex items-center justify-center border border-outline-variant/20 shadow-sm relative z-10">
                                        <span className="text-2xl font-display font-bold text-primary">
                                            {person?.name ? (person.name.split(" ").filter(Boolean).map(n => n[0]).join("").toUpperCase() || "?") : "?"}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0 relative z-10">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-xl font-display font-bold text-on-surface truncate pr-2">
                                                {person?.name || "Unknown"}
                                            </h3>
                                        </div>
                                        <p className="text-sm font-medium text-on-surface-variant truncate mb-2">
                                            {person.department} <span className="text-outline-variant mx-1">•</span> '{person.graduationYear?.toString().slice(-2) || "XX"}
                                        </p>
                                        
                                        {person.isRegistered ? (
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-tertiary-container/10 text-tertiary">
                                                Active Member
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-surface-container-high text-on-surface-variant">
                                                Pending Registration
                                            </span>
                                        )}
                                    </div>
                                </div>
                                
                                <div className="mt-8 space-y-4 relative z-10">
                                    <div className="flex items-center text-on-surface-variant text-sm font-medium group-hover:text-on-surface transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center mr-3 flex-shrink-0">
                                            <Briefcase className="h-4 w-4 text-primary" />
                                        </div>
                                        <span className="truncate">
                                            {person.currentRole ? <><span className="text-on-surface">{person.currentRole}</span> at {person.currentCompany}</> : 'Open to opportunities'}
                                        </span>
                                    </div>
                                    <div className="flex items-center text-on-surface-variant text-sm font-medium group-hover:text-on-surface transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center mr-3 flex-shrink-0">
                                            <MapPin className="h-4 w-4 text-primary" />
                                        </div>
                                        <span className="truncate">
                                            {person.location || 'Location not specified'}
                                        </span>
                                    </div>

                                    {person.skills && person.skills.length > 0 && (
                                        <div className="pt-2 flex flex-wrap gap-1.5">
                                            {person.skills.slice(0, 3).map((skill, i) => (
                                                <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant px-2 py-1 rounded-md">
                                                    {skill}
                                                </span>
                                            ))}
                                            {person.skills.length > 3 && (
                                                <span className="text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant px-2 py-1 rounded-md">
                                                    +{person.skills.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="mt-8 relative z-10 space-y-3">
                                    <button
                                        onClick={() => openProfile(person._id)}
                                        className="w-full flex justify-center items-center px-6 py-3 bg-surface-container-high text-on-surface font-medium rounded-xl hover:bg-surface-container-highest transition-colors duration-200"
                                    >
                                        View Profile
                                    </button>
                                    {person.isRegistered ? (
                                        <button
                                            onClick={() => navigate(`/mentorship?alumniId=${person._id}`)}
                                            className="w-full flex justify-center items-center px-6 py-3.5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-medium rounded-xl hover:shadow-[0_8px_16px_rgba(6,21,66,0.15)] hover:-translate-y-0.5 transition-all duration-200"
                                        >
                                            Request Mentorship
                                        </button>
                                    ) : (
                                        <button
                                            disabled
                                            title="This alumni has not registered on the platform yet"
                                            className="w-full flex justify-center items-center px-6 py-3.5 bg-surface-container text-on-surface-variant font-medium rounded-xl border border-outline-variant/20 cursor-not-allowed"
                                        >
                                            Not Available
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <ProfileModal
                userId={selectedProfileId}
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />
        </div>
    );
};

export default Directory;
