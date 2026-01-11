import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, CreditCard, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import Button from '../components/common/Button';

const Signup = () => {
    const features = [
        "Get completely online portfolio tracking panel",
        "Get easy to use financial services and risk profiling tool",
        "Get personalised portfolio advice on your existing Mutual Fund or stock portfolio",
        "Track your preplanned Financial Goal with your actual investment values",
        "Get reminder for your premiums and maturities"
    ];

    return (
        <div className="min-h-[calc(100vh-64px)] py-8 flex flex-col items-center justify-center bg-brand-light/30">
            <div className="max-w-6xl w-full mx-auto px-4 md:px-8">
                <div className="glass rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">

                    {/* Left Side: Value Proposition */}
                    <div className="lg:w-1/2 p-8 md:p-12 bg-brand-primary text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 -z-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl translate-x-20 -translate-y-20" />
                        <div className="absolute bottom-0 left-0 -z-0 w-48 h-48 bg-brand-secondary/10 rounded-full blur-3xl -translate-x-10 translate-y-10" />

                        <div className="relative z-10 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 text-brand-secondary text-xs font-bold uppercase tracking-wider mb-6">
                                    Join FinFreedom
                                </span>
                                <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
                                    We're here to <span className="text-brand-accent">help you</span> grow your wealth
                                </h2>
                            </motion.div>

                            <ul className="space-y-4">
                                {features.map((feature, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: 0.1 * idx }}
                                        className="flex items-start space-x-3 text-white/80"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span className="text-sm md:text-base">{feature}</span>
                                    </motion.li>
                                ))}
                            </ul>

                            <div className="pt-8 border-t border-white/10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-accent flex items-center justify-center">
                                        <ShieldCheck className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/40 font-bold uppercase tracking-tight">Security</p>
                                        <p className="text-lg font-bold">100% Safe & Secure</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="lg:w-1/2 p-8 md:p-12 bg-white flex flex-col">
                        <div className="flex-1">
                            {/* Tabs */}
                            <div className="flex bg-brand-light rounded-2xl p-1 mb-8">
                                <Link to="/login" className="flex-1 py-3 text-center rounded-xl font-bold text-brand-primary/40 hover:text-brand-primary transition-all">
                                    LOG IN
                                </Link>
                                <Link to="/signup" className="flex-1 py-3 text-center rounded-xl font-bold transition-all bg-white text-brand-primary shadow-sm">
                                    SIGN UP
                                </Link>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-5"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">Full Name</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <input type="text" placeholder="John Doe" className="input-field pl-11" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">City</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <input type="text" placeholder="Your City" className="input-field pl-11" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">Mobile Number</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <Phone className="w-5 h-5" />
                                            </div>
                                            <input type="tel" placeholder="+91 00000 00000" className="input-field pl-11" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">Email Address</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <Mail className="w-5 h-5" />
                                            </div>
                                            <input type="email" placeholder="john@example.com" className="input-field pl-11" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-brand-primary/70 ml-1">PAN Number</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                            <CreditCard className="w-5 h-5" />
                                        </div>
                                        <input type="text" placeholder="ABCDE1234F" className="input-field pl-11 uppercase" />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-brand-primary/70 ml-1">Date of Birth</label>
                                    <div className="flex space-x-3">
                                        <select className="flex-1 bg-brand-light rounded-2xl border-2 border-transparent px-4 py-3 outline-none focus:border-brand-accent/30 focus:bg-white transition-all font-medium appearance-none">
                                            <option>Day</option>
                                            {[...Array(31)].map((_, i) => <option key={i + 1}>{i + 1}</option>)}
                                        </select>
                                        <select className="flex-2 bg-brand-light rounded-2xl border-2 border-transparent px-4 py-3 outline-none focus:border-brand-accent/30 focus:bg-white transition-all font-medium appearance-none">
                                            <option>Month</option>
                                            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m}>{m}</option>)}
                                        </select>
                                        <select className="flex-1 bg-brand-light rounded-2xl border-2 border-transparent px-4 py-3 outline-none focus:border-brand-accent/30 focus:bg-white transition-all font-medium appearance-none">
                                            <option>Year</option>
                                            {[...Array(100)].map((_, i) => <option key={i}>{2026 - i}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <Button className="w-full py-4 text-lg font-bold bg-brand-accent hover:bg-brand-accent/90 shadow-xl shadow-brand-accent/20 border-none mt-4">
                                    Register Now
                                </Button>
                            </motion.div>
                        </div>

                        <p className="mt-8 text-center text-xs text-brand-primary/40 font-medium">
                            By registering, you agree to our <Link to="#" className="text-brand-primary font-bold hover:underline">Terms</Link> & <Link to="#" className="text-brand-primary font-bold hover:underline">Privacy Policy</Link>
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
                .input-field {
                    padding-left: 2.75rem !important;
                }
            `}</style>
        </div>
    );
};

export default Signup;
