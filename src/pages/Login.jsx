import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Lock, ArrowRight, Phone, CheckCircle2, LayoutDashboard } from 'lucide-react';
import Button from '../components/common/Button';

const Login = () => {
    const [loginAs, setLoginAs] = useState('Client');

    const features = [
        "Check your Goal Sheet at a glance",
        "Review your Goal vs actual savings status",
        "Invest online at a click",
        "Create and save your investment wish list",
        "Check the investment cart for admin advice",
        "Set and get auto reminders for payments",
        "Check various MIS of your current portfolio"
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
                                    Online Tracker
                                </span>
                                <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
                                    Explore our new and enhanced <span className="text-brand-accent">Online Wealth Tracker</span>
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
                                    <div className="w-12 h-12 rounded-2xl bg-brand-secondary flex items-center justify-center">
                                        <Phone className="w-6 h-6 text-brand-dark" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/40 font-bold uppercase tracking-tight">Support</p>
                                        <p className="text-lg font-bold">+91-9327002340</p>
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
                                <Link to="/login" className="flex-1 py-3 text-center rounded-xl font-bold transition-all bg-white text-brand-primary shadow-sm">
                                    LOG IN
                                </Link>
                                <Link to="/signup" className="flex-1 py-3 text-center rounded-xl font-bold text-brand-primary/40 hover:text-brand-primary transition-all">
                                    SIGN UP
                                </Link>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-display font-bold text-brand-primary">Welcome Back</h3>
                                    <p className="text-brand-primary/60 text-sm">Managing your wealth is now just a click away.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">Login ID</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Enter your ID"
                                                className="input-field pl-12"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-brand-primary/70 ml-1">Password</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary/30 group-focus-within:text-brand-accent transition-colors">
                                                <Lock className="w-5 h-5" />
                                            </div>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                className="input-field pl-12"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-6 py-2">
                                        <span className="text-sm font-semibold text-brand-primary/70">Login As:</span>
                                        <label className="flex items-center space-x-2 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="loginAs"
                                                    checked={loginAs === 'Client'}
                                                    onChange={() => setLoginAs('Client')}
                                                    className="peer appearance-none w-5 h-5 rounded-full border-2 border-brand-primary/10 checked:border-brand-accent transition-all"
                                                />
                                                <div className="absolute w-2.5 h-2.5 rounded-full bg-brand-accent scale-0 peer-checked:scale-100 transition-transform" />
                                            </div>
                                            <span className={`text-sm font-medium transition-colors ${loginAs === 'Client' ? 'text-brand-primary' : 'text-brand-primary/40'}`}>Client</span>
                                        </label>
                                        <label className="flex items-center space-x-2 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="loginAs"
                                                    checked={loginAs === 'Associate'}
                                                    onChange={() => setLoginAs('Associate')}
                                                    className="peer appearance-none w-5 h-5 rounded-full border-2 border-brand-primary/10 checked:border-brand-accent transition-all"
                                                />
                                                <div className="absolute w-2.5 h-2.5 rounded-full bg-brand-accent scale-0 peer-checked:scale-100 transition-transform" />
                                            </div>
                                            <span className={`text-sm font-medium transition-colors ${loginAs === 'Associate' ? 'text-brand-primary' : 'text-brand-primary/40'}`}>Associate</span>
                                        </label>
                                    </div>
                                </div>

                                <Link to="#" className="inline-block text-xs font-bold text-brand-secondary hover:text-brand-secondary/80 transition-colors uppercase tracking-wider">
                                    Forgot Password?
                                </Link>

                                <Button className="w-full py-4 text-lg font-bold bg-red-500 hover:bg-red-600 shadow-xl shadow-red-500/20 border-none">
                                    Login Now
                                </Button>
                            </motion.div>
                        </div>

                        <p className="mt-8 text-center text-xs text-brand-primary/40 font-medium">
                            Don't have an account? <Link to="/signup" className="text-brand-accent font-bold hover:underline">Start your journey</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
