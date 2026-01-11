import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import Button from '../components/common/Button';

const Contact = () => {
    return (
        <div className="pb-32">
            {/* Header */}
            <section className="py-20 bg-brand-primary text-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold"
                    >
                        Get in <span className="text-brand-secondary">Touch</span>
                    </motion.h1>
                    <p className="text-white/60 text-xl max-w-2xl mx-auto">
                        Ready to start your journey to financial freedom? We are here to help you every step of the way.
                    </p>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Info Side */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-display font-bold text-brand-primary mb-6">Contact Information</h2>
                            <p className="text-brand-primary/60 text-lg leading-relaxed mb-8">
                                Fill out the form and our team will get back to you within 24 hours.
                            </p>
                        </div>

                        <div className="space-y-8">
                            {[
                                { icon: Phone, label: 'Call Us', val: '+91 98765 43210' },
                                { icon: Mail, label: 'Email Us', val: 'contact@finfreedom33.com' },
                                { icon: MapPin, label: 'Visit Us', val: '405, ABC Complex, Near Highway, Ahmedabad, Gujarat - 380015' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start space-x-6 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-brand-primary/5">
                                    <div className="w-14 h-14 bg-brand-primary text-white rounded-xl flex items-center justify-center shrink-0">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold uppercase tracking-widest text-brand-primary/40 mb-1">{item.label}</h4>
                                        <p className="text-xl font-bold text-brand-primary font-display">{item.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Placeholder for Map */}
                        <div className="h-64 bg-brand-primary/5 rounded-[2rem] border-2 border-dashed border-brand-primary/10 flex items-center justify-center overflow-hidden">
                            <div className="text-center space-y-2">
                                <MapPin className="w-10 h-10 text-brand-primary/20 mx-auto" />
                                <p className="text-brand-primary/30 font-bold uppercase tracking-widest text-xs">Map View (Placeholder)</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full -mr-16 -mt-16" />

                        <div className="mb-10 flex items-center space-x-4">
                            <div className="p-3 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                                <MessageSquare className="w-6 h-6 text-brand-primary" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold font-display tracking-tight text-brand-primary">Inquiry Form</h3>
                                <p className="text-xs text-brand-primary/40 uppercase tracking-widest">Send us a message</p>
                            </div>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-brand-primary/60 ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full px-6 py-4 rounded-xl border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-white/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-brand-primary/60 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-6 py-4 rounded-xl border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-white/50"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-brand-primary/60 ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+91 00000 00000"
                                    className="w-full px-6 py-4 rounded-xl border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-white/50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-brand-primary/60 ml-1">Subject</label>
                                <select className="w-full px-6 py-4 rounded-xl border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-white/50 appearance-none">
                                    <option>Mutual Fund Inquiry</option>
                                    <option>Insurance Planning</option>
                                    <option>Taxation Advice</option>
                                    <option>Others</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-brand-primary/60 ml-1">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell us how we can help you..."
                                    className="w-full px-6 py-4 rounded-xl border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-white/50 resize-none"
                                />
                            </div>

                            <Button className="w-full p-5 text-lg flex items-center justify-center space-x-3">
                                <span>Send Message</span>
                                <Send className="w-5 h-5" />
                            </Button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
