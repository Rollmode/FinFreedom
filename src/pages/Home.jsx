import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import SIPCalculator from '../components/interactive/SIPCalculator';
import InteractiveServiceTabs from '../components/interactive/InteractiveServiceTabs';
import MobileAppSection from '../components/sections/MobileAppSection';
import RiskEducationSection from '../components/sections/RiskEducationSection';
import EKYCSection from '../components/sections/EKYCSection';
import TestimonialSection from '../components/sections/TestimonialSection';
import VideoSection from '../components/sections/VideoSection';
import ContactHomeSection from '../components/sections/ContactHomeSection';
import { ArrowRight, Shield, Rocket, TrendingUp, Search } from 'lucide-react';
import logo from '../assets/logo.png';

const Home = () => {
    return (
        <div className="space-y-12 mb-12 text-[#333]">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-6 pb-12 bg-white">
                <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-brand-accent/10 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-secondary/10 text-brand-secondary rounded-full border border-brand-secondary/20">
                            <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-wider">Invest with Discipline</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                            Invest in the best <span className="gradient-text">mutual funds</span>
                        </h1>

                        <p className="text-xl text-brand-primary/60 leading-relaxed max-w-xl">
                            Starting As low as ₹500. Professional guidance for high-growth potential and tax-saving solutions.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <Button className="w-full sm:w-auto px-8 py-4 text-lg flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 border-none">
                                <span>Start Investing</span>
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-3 gap-8 pt-8">
                            {[
                                { label: 'Verified Experts', val: '100+' },
                                { label: 'Clients Served', val: '1500+' },
                                { label: 'Cities Covered', val: '25+' },
                            ].map((stat, idx) => (
                                <div key={idx} className="space-y-1">
                                    <p className="text-2xl font-bold font-display">{stat.val}</p>
                                    <p className="text-xs text-brand-primary/40 uppercase tracking-widest">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 glass rounded-[2rem] p-4 transform lg:rotate-3 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=2071"
                                alt="Wealth Management"
                                className="rounded-[1.5rem] shadow-2xl"
                            />
                            {/* Floating Card */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-2xl hidden md:block"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center">
                                        <TrendingUp className="text-white w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-brand-primary/40 font-bold uppercase tracking-tight">Growth Projection</p>
                                        <p className="text-lg font-bold">+12.5% Annualized</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        {/* Background elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/5 rounded-full -z-10 animate-pulse" />
                    </motion.div>
                </div>
            </section>

            {/* Interactive Content Section */}
            <InteractiveServiceTabs />

            {/* Risk Education Section */}
            <RiskEducationSection />

            {/* Video Education Section */}
            <VideoSection />

            {/* e-KYC Onboarding Section */}
            <EKYCSection />

            {/* Mobile App Section */}
            <MobileAppSection />

            {/* Testimonials Section */}
            <TestimonialSection />

            {/* Contact Home Section */}
            <ContactHomeSection />
        </div>
    );
};

export default Home;
