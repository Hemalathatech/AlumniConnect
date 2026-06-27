import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { X, User, Briefcase, GraduationCap, MapPin, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_URL } from '../config';

const ProfileModal = ({ userId, isOpen, onClose }) => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProfile = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`/api/auth/user/${userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setProfile(res.data.user);
            } else {
                setError('Failed to load profile.');
            }
        } catch (err) {
            console.error("Error fetching profile", err);
            setError('Error loading profile data. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        if (isOpen && userId) {
            fetchProfile();
        }
    }, [isOpen, userId, fetchProfile]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-surface/80 backdrop-blur-sm font-body">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_40px_-4px_rgba(6,21,66,0.1)] ring-1 ring-outline-variant/20 w-full max-w-5xl overflow-hidden max-h-[90vh] flex flex-col relative"
                >
                    {/* Close Button Header */}
                    <div className="absolute top-4 right-4 z-50">
                        <button onClick={onClose} className="bg-surface-container-lowest/80 backdrop-blur-md hover:bg-surface-container-lowest text-on-surface p-2.5 rounded-full shadow-lg border border-outline-variant/10 transition-all hover:scale-110">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="overflow-y-auto w-full h-full pb-8">
                        {loading ? (
                            <div className="flex justify-center items-center h-64 w-full">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
                            </div>
                        ) : error ? (
                            <div className="flex justify-center items-center h-64 w-full flex-col">
                                <div className="text-error font-medium py-10 bg-error-container/30 px-8 rounded-2xl">{error}</div>
                                <button onClick={fetchProfile} className="mt-4 px-6 py-2 bg-primary text-white rounded-full font-bold text-sm">Retry</button>
                            </div>
                        ) : profile ? (
                            <div className="w-full">
                                {/* Header with Background and Avatar */}
                                <div className="h-48 bg-gradient-to-r from-primary via-primary/90 to-tertiary relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                                </div>
                                
                                <div className="px-8 pb-10 relative">
                                    <div className="absolute -top-20 left-8">
                                        <div className="relative group/avatar">
                                            <div className="h-36 w-36 rounded-3xl border-4 border-surface-container-lowest bg-surface-container overflow-hidden flex justify-center items-center shadow-lg transition-transform duration-300">
                                                {profile.profilePicture ? (
                                                    <img
                                                        src={`${API_URL}${profile.profilePicture}`}
                                                        alt="Profile"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <User className="h-16 w-16 text-primary/40" />
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-20 lg:pt-0 lg:ml-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mt-4 lg:mt-0">
                                        <div>
                                            <h3 className="text-4xl font-display font-bold text-on-surface tracking-tight">{profile.name}</h3>
                                            <p className="text-lg text-on-surface-variant font-medium mt-1 tracking-wide flex items-center space-x-2 flex-wrap">
                                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-1 sm:mb-0 ${profile.role === 'alumni' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-primary/10 text-primary'}`}>
                                                    {profile.role}
                                                </span>
                                                {profile.currentRole && <span className="mb-1 sm:mb-0">• {profile.currentRole} at {profile.currentCompany}</span>}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-outline-variant/10 px-8 py-10 space-y-10">
                                    {/* Summary Section */}
                                    {profile.bio && (
                                        <div>
                                            <h4 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-3">Professional Summary</h4>
                                            <p className="text-on-surface text-lg leading-relaxed">{profile.bio}</p>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        {/* Academic Background */}
                                        <div>
                                            <h4 className="flex items-center text-xl font-display font-bold text-primary mb-6">
                                                <div className="bg-primary/10 p-2 rounded-xl mr-3">
                                                    <GraduationCap className="h-5 w-5" />
                                                </div>
                                                Academic Background
                                            </h4>
                                            <div className="bg-surface-container-low p-6 rounded-3xl ring-1 ring-outline-variant/5 space-y-4">
                                                <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Department</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.department || 'Not specified'}</span>
                                                </div>
                                                <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Degree</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.degree || 'Not specified'}</span>
                                                </div>
                                                <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Major</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.major || 'Not specified'}</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Class Of</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.graduationYear || 'Not specified'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Professional Details */}
                                        <div>
                                            <h4 className="flex items-center text-xl font-display font-bold text-tertiary mb-6">
                                                <div className="bg-tertiary/10 p-2 rounded-xl mr-3">
                                                    <Briefcase className="h-5 w-5" />
                                                </div>
                                                Professional Details
                                            </h4>
                                            <div className="bg-surface-container-low p-6 rounded-3xl ring-1 ring-outline-variant/5 space-y-4">
                                                <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Organization</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.currentCompany || 'Not specified'}</span>
                                                </div>
                                                <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Designation</span>
                                                    <span className="font-medium text-on-surface text-right">{profile.currentRole || 'Not specified'}</span>
                                                </div>
                                                <div>
                                                    <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant block mb-3">Skills</span>
                                                    <div className="flex flex-wrap gap-2">
                                                        {profile.skills && profile.skills.length > 0 ? profile.skills.map((skill, index) => (
                                                            <span key={index} className="px-3 py-1 bg-tertiary-container/30 text-tertiary text-xs font-bold uppercase tracking-widest rounded-full">{skill.trim()}</span>
                                                        )) : <span className="text-on-surface-variant italic text-sm">No skills specified</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mentorship & Contact */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        {/* Mentorship Interests */}
                                        <div>
                                            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-4 flex items-center">
                                                <span className="text-lg mr-2">✨</span> Mentoring Goals
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {profile.interests && profile.interests.length > 0 ? profile.interests.map((interest, index) => (
                                                    <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full">{interest.trim()}</span>
                                                )) : <span className="text-on-surface-variant italic text-sm">No mentoring interests specified</span>}
                                            </div>
                                        </div>

                                        {/* Contact & Links */}
                                        <div>
                                            <h4 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4">Contact Information</h4>
                                            <div className="space-y-4">
                                                <div className="space-y-3">
                                                    <div className="flex items-center text-on-surface font-medium">
                                                        <MapPin className="h-5 w-5 mr-3 text-tertiary" /> 
                                                        {profile.location || <span className="text-on-surface-variant italic">Unspecified Location</span>}
                                                    </div>
                                                    <div className="flex items-center text-on-surface font-medium">
                                                        <Linkedin className="h-5 w-5 mr-3 text-[#0A66C2]" /> 
                                                        {profile.linkedinProfile ? (
                                                            <a href={profile.linkedinProfile} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline transition-colors block truncate max-w-[250px]">
                                                                {profile.linkedinProfile.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '') || 'LinkedIn Profile'}
                                                            </a>
                                                        ) : <span className="text-on-surface-variant italic">No LinkedIn Connected</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProfileModal;
