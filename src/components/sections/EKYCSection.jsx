import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Laptop, ShieldCheck, Zap, FileText } from 'lucide-react';
import Button from '../common/Button';

const EKYCSection = () => {
    const benefits = [
        'Understand what laws and regulations you required.',
        'Keep known criminals out of your Mutual Funds business.',
        'Be confident you know your customer base.',
        'Identify high risk customers as you take them on.'
    ];

    const features = [
        { icon: <FileText className="w-5 h-5" />, label: 'Paperless' },
        { icon: <ShieldCheck className="w-5 h-5" />, label: 'Safe & Secure' },
        { icon: <Zap className="w-5 h-5" />, label: 'Fast & Easy' }
    ];

    return (
        <section className="py-16 bg-brand-primary text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                            Take the easy road to make your first Mutual Fund investment with e-KYC
                        </h2>
                        <p className="text-white/70 text-lg leading-relaxed max-w-xl">
                            Now help protect your family and give you peace of mind by doing an estate plan. It is not just a will or a trust but a cementing plan to deal with the importance in life.
                        </p>

                        <div className="space-y-4">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-start space-x-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                                    <span className="text-white/80 font-medium">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <Button className="bg-red-500 hover:bg-red-600 px-10 py-4 text-lg border-none">
                                Start e-KYC
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right Visuals */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative glass p-4 rounded-[2.5rem] bg-white/5 border-white/10">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1496065187959-7f07b8353c55?auto=format&fit=crop&q=80&w=2070"
                                    alt="e-KYC Process"
                                    className="w-full h-auto opacity-70"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/80 to-transparent flex flex-col justify-center items-center text-center p-8">
                                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 space-y-4">
                                        <h3 className="text-6xl font-black text-brand-secondary">e-KYC</h3>
                                        <p className="text-sm font-bold uppercase tracking-widest">Get e-kyc done and avail all this feature</p>

                                        <div className="flex justify-center space-x-8 pt-4">
                                            {features.map((f, i) => (
                                                <div key={i} className="flex flex-col items-center space-y-2">
                                                    <div className="w-10 h-10 bg-brand-secondary rounded-full flex items-center justify-center text-brand-primary">
                                                        {f.icon}
                                                    </div>
                                                    <span className="text-[10px] uppercase font-bold tracking-tight">{f.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Backdrop Glow */}
                        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-brand-secondary/20 rounded-full blur-[120px] -z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default EKYCSection;
