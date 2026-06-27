import { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee, Heart, History, CreditCard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => { resolve(true); };
        script.onerror = () => { resolve(false); };
        document.body.appendChild(script);
    });
};

const Donations = () => {
    const { user } = useAuth();
    const [donations, setDonations] = useState([]);
    const [amount, setAmount] = useState('');
    const [campaign, setCampaign] = useState('General Fund');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        fetchMyDonations();
    }, []);

    const fetchMyDonations = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/donations/my-donations', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDonations(res.data.data);
        } catch (error) {
            console.error("Error fetching donations", error);
        }
    };

    const handleDonateClick = async (e) => {
        e.preventDefault();
        if (!amount || amount <= 0) return;

        setLoading(true);
        setSuccessMsg('');

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const res = await loadRazorpayScript();
            if (!res) {
                alert('Razorpay SDK failed to load. Are you online?');
                setLoading(false);
                return;
            }

            // 1. Create order on backend
            const orderRes = await axios.post('/api/donations/create-order', { amount }, config);
            
            if (!orderRes.data.success) {
                alert('Server error. Please try again.');
                setLoading(false);
                return;
            }

            // 2. Setup Razorpay options
            const options = {
                key: 'rzp_test_placeholderKeyId', // This should be synced with your backend settings
                amount: orderRes.data.order.amount,
                currency: 'INR',
                name: 'AlumniConnect',
                description: `Donation to ${campaign}`,
                order_id: orderRes.data.order.id,
                handler: async function (response) {
                    try {
                        // 3. Verify payment on backend
                        const verifyRes = await axios.post('/api/donations/verify', {
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature,
                            amount,
                            campaign,
                            message,
                            currency: 'INR'
                        }, config);

                        if (verifyRes.data.success) {
                            setSuccessMsg('Thank you for your generous donation!');
                            setAmount('');
                            setMessage('');
                            fetchMyDonations();
                        }
                    } catch (err) {
                        console.error('Verification failed', err);
                        alert('Payment verification failed. Please contact support if money was deducted.');
                    }
                },
                prefill: {
                    name: user?.name,
                    email: user?.email,
                },
                theme: {
                    color: '#605D2D' // Primary color matching design system
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error("Payment initiation failed", error);
            alert("Could not process request. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <h1 className="text-4xl font-display font-bold text-primary mb-12 flex items-center tracking-tight">
                <Heart className="h-10 w-10 text-tertiary mr-3" /> Support Your College
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Donation Form */}
                <div className="flex flex-col">
                    <div className="bg-surface-container-lowest shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 rounded-3xl p-8 lg:p-10 flex-1">
                        <h2 className="text-2xl font-display font-bold text-on-surface mb-8 tracking-tight flex items-center">
                            <CreditCard className="h-6 w-6 mr-3 text-primary" /> Make a Donation
                        </h2>

                        {successMsg && (
                            <div className="mb-6 bg-tertiary-container/30 text-tertiary font-medium px-5 py-4 rounded-2xl ring-1 ring-tertiary/20">
                                {successMsg}
                            </div>
                        )}

                        <form onSubmit={handleDonateClick} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-on-surface uppercase tracking-widest mb-2">Campaign</label>
                                <select
                                    value={campaign}
                                    onChange={(e) => setCampaign(e.target.value)}
                                    className="block w-full px-4 py-3 bg-surface-container font-medium text-on-surface border-0 focus:ring-2 focus:ring-primary/20 rounded-xl transition-all"
                                >
                                    <option>General Fund</option>
                                    <option>Scholarship Program</option>
                                    <option>Campus Development</option>
                                    <option>Student Activities</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-on-surface uppercase tracking-widest mb-2">Amount (INR)</label>
                                <div className="relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <IndianRupee className="h-5 w-5 text-on-surface-variant font-medium" />
                                    </div>
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="block w-full pl-11 pr-12 py-3 bg-surface-container font-medium text-on-surface border-0 focus:ring-2 focus:ring-primary/20 rounded-xl transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-on-surface uppercase tracking-widest mb-2">Message (Optional)</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    rows={3}
                                    className="block w-full px-4 py-3 bg-surface-container font-medium text-on-surface border-0 focus:ring-2 focus:ring-primary/20 rounded-xl transition-all resize-none placeholder:text-on-surface-variant/60"
                                    placeholder="Leave a message of support..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3.5 px-6 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide text-white bg-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 hover:-translate-y-0.5 transition-all mt-4"
                            >
                                {loading ? 'Processing...' : 'Donate Now'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Donation History */}
                <div className="flex flex-col">
                    <div className="bg-surface-container-lowest shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10 rounded-3xl p-8 lg:p-10 flex-1">
                        <h2 className="text-xl font-display font-bold text-on-surface mb-8 tracking-tight flex items-center">
                            <History className="h-5 w-5 mr-3 text-on-surface-variant" /> Donation History
                        </h2>

                        <div className="flow-root">
                            <ul className="-my-2 divide-y divide-outline-variant/10">
                                {donations && donations.map((d) => (
                                    <li key={d._id} className="py-5">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex-shrink-0">
                                                <div className="h-10 w-10 rounded-2xl bg-tertiary-container/30 flex items-center justify-center text-tertiary group">
                                                    <IndianRupee className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-base font-display font-bold text-on-surface truncate">
                                                    ₹{d.amount} <span className="text-on-surface-variant text-sm font-medium mx-1">to</span> {d.campaign}
                                                </p>
                                                <p className="text-sm font-medium text-on-surface-variant mt-1">
                                                    {new Date(d.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-tertiary-container/30 text-tertiary">
                                                    {d.status}
                                                </span>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                                {(!donations || donations.length === 0) && (
                                    <li className="py-8 text-center">
                                        <p className="text-on-surface-variant font-medium">No donations yet. Make your first donation today!</p>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Donations;
