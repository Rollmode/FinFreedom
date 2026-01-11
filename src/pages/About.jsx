import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Calculator, TrendingUp, Landmark, LineChart, ShieldCheck, ReceiptText } from 'lucide-react';
import logo from '../assets/logo.png';

const About = () => {
    const solutions = [
        { title: 'Financial Calculation', icon: Calculator, image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2011' },
        { title: 'Mutual Fund', icon: TrendingUp, image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=2071' },
        { title: 'Fixed Deposits', icon: Landmark, image: 'https://images.unsplash.com/photo-1550565118-3a14e8d0386f?auto=format&fit=crop&q=80&w=2070' },
        { title: 'Equity Trading', icon: LineChart, image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2070' },
        { title: 'Insurance', icon: ShieldCheck, image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2070' },
        { title: 'Taxation', icon: ReceiptText, image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=2026' },
    ];

    return (
        <div className="pb-12">
            {/* Header / Hero Section */}
            <section className="relative py-12 bg-brand-primary overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center space-x-2 text-white/40 text-sm font-bold uppercase tracking-widest mb-4"
                    >
                        <Link to="/" className="hover:text-brand-secondary transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-brand-secondary">About Us</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-display font-bold text-white"
                    >
                        About Us
                    </motion.h1>
                </div>
            </section>

            {/* Founder's Story Section */}
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="glass p-8 md:p-12 rounded-[3rem] border-white/40 shadow-2xl flex items-center justify-center bg-white/50">
                            <img
                                src={logo}
                                alt="FinFreedom Logo"
                                className="w-full max-w-sm h-auto drop-shadow-2xl animate-float"
                            />
                        </div>
                        {/* Decorative circles */}
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-secondary/10 rounded-full blur-2xl -z-10" />
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-display font-bold text-brand-primary border-l-4 border-brand-secondary pl-6">
                                "A Hobby Turned Profession"
                            </h2>
                            <div className="space-y-4 text-brand-primary/70 leading-relaxed text-lg text-justify">
                                <p>
                                    That's how I would want to describe my foray into the world of finance. I am an alumnus of <span className="text-brand-primary font-bold">LD College of Engineering, Ahmedabad</span>, and also of <span className="text-brand-primary font-bold">Bhartiya Vidya Bhavan, Mumbai</span>, where I did my "Diploma in Business Management".
                                </p>
                                <p>
                                    Also, I have obtained <span className="text-brand-primary font-bold">Certified Financial Planner Certification</span> from FPSB India in the year 2009. It was the leaning towards the myriad options in the world of finance that made me move from Engineering to <span className="text-brand-accent font-bold italic">"INVESTMENT CONSULTANCY"</span>.
                                </p>
                                <p>
                                    From being a "Layman" to an "Experienced Financial Consultant", the journey has been memorable, enjoyable and a process of constant learning. A strong believer of <span className="text-brand-secondary font-bold">"Power of Compounding"</span> and an avid reader, I have "Retired (read Financial Freedom)" at an <strong>age of 33</strong> (in the year 1999). Since then, I have been running my own financial consultancy firm.
                                </p>
                                <p>
                                    I am an active Rotary Club Member and an enthusiastic cricket player. These two activities keep me active in my leisure time. My advice: <span className="italic font-medium text-brand-primary">An early bird catches the worm.</span> Similarly, those who invest early in life (read first salary) however small, shall reap rich dividends.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 space-y-8 relative overflow-hidden md:overflow-visible"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="glass p-8 rounded-3xl space-y-4 border-brand-primary/5">
                            <h3 className="text-2xl font-bold text-brand-primary">Our Approach</h3>
                            <p className="text-brand-primary/70 leading-relaxed">
                                At <span className="font-bold text-brand-primary">FinFreedom33 LLP</span>, We adopt a structured & disciplined approach & provide you portfolio solutions which meet your requirements and milestones.
                            </p>
                        </div>
                        <div className="glass p-8 rounded-3xl space-y-4 border-brand-primary/5 bg-brand-primary text-white">
                            <h3 className="text-2xl font-bold">Our Commitment</h3>
                            <p className="text-white/70 leading-relaxed">
                                We offer you a complete range of solutions that complement our services. The approach is to recommend product solutions within your overall asset allocation in an unbiased manner after evaluating all options.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6 text-brand-primary/70 leading-relaxed text-lg max-w-4xl mx-auto text-center">
                        <p>
                            Work with us to develop a wealth creation and protection plan that provides you with the best chance to reach your financial goals according to your specific needs and comfort levels.
                        </p>
                        <p className="font-medium text-brand-primary">
                            Explore the comprehensive array of services, programs, and products we offer designed to support optimal wealth creation and protection.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Specific Solutions Section */}
            <section className="bg-brand-light/50 py-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-primary">
                            We offer specific <span className="gradient-text">solutions</span>
                        </h2>
                        <p className="text-brand-primary/60 max-w-2xl mx-auto">
                            Below are the services offered by us to help you in investing for your various stages of life so that you can live your life freely.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {solutions.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative h-64 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-brand-primary/90 via-brand-primary/40 to-transparent group-hover:from-brand-accent/90 transition-colors duration-500" />

                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-brand-accent transition-all">
                                            <item.icon className="w-6 h-6 text-white group-hover:text-brand-accent transition-colors" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white group-hover:translate-x-2 transition-transform">
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
