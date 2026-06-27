import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { User, Briefcase, GraduationCap, MapPin, Linkedin, Save, Camera, Edit2, X } from 'lucide-react';
import { API_URL } from '../config';

const Profile = () => {
    const { user, setUser, loading } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        department: '',
        graduationYear: '',
        degree: '',
        major: '',
        currentCompany: '',
        currentRole: '',
        skills: '',
        interests: '',
        bio: '',
        location: '',
        linkedinProfile: '',
        profilePicture: ''
    });
    const [message, setMessage] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                role: user.role || '',
                department: user.department || '',
                graduationYear: user.graduationYear || '',
                degree: user.degree || '',
                major: user.major || '',
                currentCompany: user.currentCompany || '',
                currentRole: user.currentRole || '',
                skills: user.skills ? user.skills.join(', ') : '',
                interests: user.interests ? user.interests.join(', ') : '',
                bio: user.bio || '',
                location: user.location || '',
                linkedinProfile: user.linkedinProfile || '',
                profilePicture: user.profilePicture || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formDataObj = new FormData();
        formDataObj.append('profilePicture', file);
        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            };
            const res = await axios.post('/api/upload', formDataObj, config);

            // Update local state with new image path
            setFormData(prev => ({ ...prev, profilePicture: res.data.filePath }));
            setMessage('Image uploaded temporarily. Click Save Changes to save.');
        } catch (error) {
            console.error(error);
            setMessage('Portrait upload failed');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };

            const { email: _email, role: _role, graduationYear, ...restFormData } = formData;
            const dataToSubmit = {
                ...restFormData,
                skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(s => s) : [],
                interests: formData.interests ? formData.interests.split(',').map(i => i.trim()).filter(i => i) : []
            };

            // Only add graduationYear if it's a valid number, otherwise let the backend ignore it
            if (graduationYear && !isNaN(parseInt(graduationYear))) {
                dataToSubmit.graduationYear = parseInt(graduationYear);
            }

            const res = await axios.put('/api/auth/profile', dataToSubmit, config);
            setUser(res.data.user); // Update global user context
            setMessage('Profile updated successfully.');
            setIsEditing(false);
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.message;
            setMessage(`Failed to update profile: ${errorMsg}`);
            console.error("Profile update error details:", error.response?.data || error);
        }
    };

    if (loading || !user) return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading...</div>;

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <div className="bg-surface-container-lowest shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 rounded-3xl overflow-hidden group">
                {/* Header with Background and Avatar */}
                <div className="h-48 bg-gradient-to-r from-primary via-primary/90 to-tertiary relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                </div>
                
                <div className="px-8 pb-10 relative">
                    <div className="absolute -top-20 left-8">
                        <div className="relative group/avatar">
                            <div className="h-36 w-36 rounded-3xl border-4 border-surface-container-lowest bg-surface-container overflow-hidden flex justify-center items-center shadow-lg transition-transform duration-300 group-hover/avatar:scale-105">
                                {formData.profilePicture ? (
                                    <img
                                        src={`${API_URL}${formData.profilePicture}`}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <User className="h-16 w-16 text-primary/40" />
                                )}
                            </div>
                            {isEditing && (
                                <label className="absolute -bottom-2 -right-2 bg-tertiary p-3 rounded-full cursor-pointer hover:bg-tertiary/90 text-white shadow-lg transition-transform hover:scale-110">
                                    <Camera className="h-5 w-5" />
                                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                                </label>
                            )}
                        </div>
                    </div>

                    <div className="pt-20 lg:pt-0 lg:ml-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mt-4 lg:mt-0">
                        <div>
                            <h3 className="text-4xl font-display font-bold text-on-surface tracking-tight">{formData.name}</h3>
                            <p className="text-lg text-on-surface-variant font-medium mt-1 tracking-wide flex items-center space-x-2">
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${formData.role === 'alumni' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-primary/10 text-primary'}`}>
                                    {formData.role}
                                </span>
                                {formData.currentRole && <span>• {formData.currentRole} at {formData.currentCompany}</span>}
                            </p>
                        </div>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className={`flex items-center px-6 py-2.5 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide transition-all ${isEditing ? 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high' : 'bg-primary text-white hover:bg-primary-container hover:-translate-y-0.5'}`}
                        >
                            {isEditing ? <><X className="h-4 w-4 mr-2" /> Cancel</> : <><Edit2 className="h-4 w-4 mr-2" /> Edit Profile</>}
                        </button>
                    </div>
                </div>

                <div className="border-t border-outline-variant/10 px-8 py-10">
                    {message && (
                        <div className={`mb-8 p-4 font-medium rounded-2xl ring-1 flex items-center ${message.includes('success') ? 'bg-green-50 text-green-700 ring-green-200' : 'bg-tertiary-container/40 text-tertiary ring-tertiary/20'}`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {/* Summary Section */}
                        {isEditing ? (
                            <div className="bg-surface-container-low p-6 rounded-3xl ring-1 ring-outline-variant/5">
                                <label className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-3 block">Professional Summary</label>
                                <textarea name="bio" value={formData.bio} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0 resize-none placeholder:text-on-surface-variant/50" placeholder="A brief introduction about yourself and your career narrative." rows={4} />
                            </div>
                        ) : formData.bio && (
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-3">Professional Summary</h4>
                                <p className="text-on-surface text-lg leading-relaxed">{formData.bio}</p>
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
                                <div className="space-y-4">
                                    {isEditing ? (
                                        <>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Department</label>
                                                <input type="text" name="department" value={formData.department} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="e.g. Computer Science" />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Degree</label>
                                                <input type="text" name="degree" value={formData.degree} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="e.g. B.Tech" />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Major Specialization</label>
                                                <input type="text" name="major" value={formData.major} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="e.g. Artificial Intelligence" />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Graduation Year</label>
                                                <input type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="YYYY" />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="bg-surface-container-low p-6 rounded-3xl ring-1 ring-outline-variant/5 space-y-4">
                                            <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Department</span>
                                                <span className="font-medium text-on-surface text-right">{formData.department || 'Not specified'}</span>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Degree</span>
                                                <span className="font-medium text-on-surface text-right">{formData.degree || 'Not specified'}</span>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Major</span>
                                                <span className="font-medium text-on-surface text-right">{formData.major || 'Not specified'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Class Of</span>
                                                <span className="font-medium text-on-surface text-right">{formData.graduationYear || 'Not specified'}</span>
                                            </div>
                                        </div>
                                    )}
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
                                <div className="space-y-4">
                                    {isEditing ? (
                                        <>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Current Company</label>
                                                <input type="text" name="currentCompany" value={formData.currentCompany} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-tertiary/20 transition-all font-medium border-0" placeholder="Where do you work?" />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Current Role</label>
                                                <input type="text" name="currentRole" value={formData.currentRole} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-tertiary/20 transition-all font-medium border-0" placeholder="What is your title?" />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1.5 block">Skills (Comma separated)</label>
                                                <textarea name="skills" value={formData.skills} onChange={handleChange} className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-tertiary/20 transition-all font-medium border-0 resize-none" placeholder="e.g. React, Node.js, Leadership" rows={2} />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="bg-surface-container-low p-6 rounded-3xl ring-1 ring-outline-variant/5 space-y-4">
                                            <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Organization</span>
                                                <span className="font-medium text-on-surface text-right">{formData.currentCompany || 'Not specified'}</span>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-outline-variant/5 pb-3">
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Designation</span>
                                                <span className="font-medium text-on-surface text-right">{formData.currentRole || 'Not specified'}</span>
                                            </div>
                                            <div>
                                                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant block mb-3">Skills</span>
                                                <div className="flex flex-wrap gap-2">
                                                    {formData.skills ? formData.skills.split(',').map((skill, index) => (
                                                        <span key={index} className="px-3 py-1 bg-tertiary-container/30 text-tertiary text-xs font-bold uppercase tracking-widest rounded-full">{skill.trim()}</span>
                                                    )) : <span className="text-on-surface-variant italic text-sm">No skills specified</span>}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Mentorship & Contact */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Mentorship Interests */}
                            <div className={`${isEditing ? 'bg-primary/5 p-6 rounded-3xl ring-1 ring-primary/10' : ''}`}>
                                <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-4 flex items-center">
                                    <span className="text-lg mr-2">✨</span> Mentoring Goals
                                </h4>
                                {isEditing ? (
                                    <div>
                                        <label className="text-xs font-bold uppercase tracking-widest text-primary/70 mb-1.5 block">Interests</label>
                                        <textarea name="interests" value={formData.interests} onChange={handleChange} className="bg-surface-container-lowest px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all font-medium border-0 resize-none" placeholder="e.g. AI, Venture Capital, Relocation" rows={3} />
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {formData.interests ? formData.interests.split(',').map((interest, index) => (
                                            <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full">{interest.trim()}</span>
                                        )) : <span className="text-on-surface-variant italic text-sm">No mentoring interests specified</span>}
                                    </div>
                                )}
                            </div>

                            {/* Contact & Links */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4">Contact Information</h4>
                                <div className="space-y-4">
                                    {isEditing ? (
                                        <>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <MapPin className="h-4 w-4 text-on-surface-variant" />
                                                </div>
                                                <input type="text" name="location" value={formData.location} onChange={handleChange} className="bg-surface-container pl-11 pr-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="Location" />
                                            </div>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <Linkedin className="h-4 w-4 text-on-surface-variant" />
                                                </div>
                                                <input type="text" name="linkedinProfile" value={formData.linkedinProfile} onChange={handleChange} className="bg-surface-container pl-11 pr-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium border-0" placeholder="LinkedIn Profile URL" />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="space-y-3">
                                            <div className="flex items-center text-on-surface font-medium">
                                                <MapPin className="h-5 w-5 mr-3 text-tertiary" /> 
                                                {formData.location || <span className="text-on-surface-variant italic">Unspecified Location</span>}
                                            </div>
                                            <div className="flex items-center text-on-surface font-medium">
                                                <Linkedin className="h-5 w-5 mr-3 text-[#0A66C2]" /> 
                                                {formData.linkedinProfile ? (
                                                    <a href={formData.linkedinProfile} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline transition-colors block truncate max-w-[250px]">
                                                        {formData.linkedinProfile.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '') || 'LinkedIn Profile'}
                                                    </a>
                                                ) : <span className="text-on-surface-variant italic">No LinkedIn Connected</span>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        {isEditing && (
                            <div className="pt-8 border-t border-outline-variant/10 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="flex items-center px-8 py-3.5 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide text-white bg-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 hover:-translate-y-0.5 transition-all"
                                >
                                    <Save className="h-5 w-5 mr-2" /> {uploading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
