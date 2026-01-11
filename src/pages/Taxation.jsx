import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, PieChart, Coins, ExternalLink } from 'lucide-react';
import Button from '../components/common/Button';

const Taxation = () => {
    return (
        <div className="pb-32">
            {/* Hero */}
            <section className="bg-brand-light py-24 border-b border-brand-primary/5">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-brand-primary">
                            Smater <span className="gradient-text">Tax Planning</span>
                        </h1>
                        <p className="text-xl text-brand-primary/60 leading-relaxed">
                            Don't just pay taxes—save and grow your wealth simultaneously with our strategic tax-planning solutions.
                        </p>
                        <div className="flex space-x-4">
                            <Button>Explore ELSS</Button>
                            <Button variant="outline">Consult Expert</Button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="glass p-8 rounded-[3rem] border-brand-primary/10 shadow-2xl space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600">
                                    <Coins className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Tax Savings</h4>
                                    <p className="text-xs text-brand-primary/40 uppercase tracking-widest">Up to ₹46,800/year</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-brand-primary/60 uppercase tracking-widest">Top Tax Saving Schemes (ELSS)</p>
                                <div className="space-y-2">
                                    {[
                                        { name: 'Quant Tax Plan', returns: '32.4%' },
                                        { name: 'SBI Long Term Equity', returns: '24.1%' },
                                        { name: 'DSP Tax Saver', returns: '21.8%' },
                                    ].map((fund, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 bg-white/50 rounded-xl border border-brand-primary/5">
                                            <span className="font-bold text-brand-primary">{fund.name}</span>
                                            <span className="text-brand-accent font-bold">{fund.returns}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why ELSS */}
            <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-display font-bold">The Power of ELSS</h2>
                    <p className="text-brand-primary/60 max-w-2xl mx-auto">Equity Linked Savings Scheme (ELSS) is one of the best ways to save tax under Section 80C while building long-term wealth.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { title: 'Lowest Lock-in', val: '3 Years', desc: 'Shorter than PPF (15Y) or NSC (5Y).' },
                        { title: 'Tax Benefits', val: 'Sec 80C', desc: 'Deduction up to ₹1.5 Lakhs.' },
                        { title: 'High Potential', val: 'Equity', desc: 'Direct exposure to stock market growth.' },
                        { title: 'SIP Mode', val: '₹500', desc: 'Start small and invest regularly.' },
                    ].map((card, idx) => (
                        <div key={idx} className="glass p-8 rounded-3xl border-brand-primary/5 text-center space-y-4 hover:bg-brand-primary hover:text-white transition-all duration-500 group">
                            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary/40 group-hover:text-white/40">{card.title}</h4>
                            <p className="text-3xl font-bold font-display text-brand-primary group-hover:text-brand-secondary transition-colors">{card.val}</p>
                            <p className="text-sm text-brand-primary/60 group-hover:text-white/60">{card.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison section */}
            <section className="py-24 bg-brand-primary text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-96 h-96 bg-brand-secondary/5 rounded-full -ml-48 -mt-48 blur-3xl opacity-20" />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-display font-bold">Plan Your Taxes <span className="text-brand-secondary">Early.</span></h2>
                            <p className="text-white/60 text-lg leading-relaxed">
                                Most people wait until March to plan their taxes, missing out on months of potential growth. Starting in April allows your money to work for you for the whole year.
                            </p>
                            <div className="flex items-center space-x-6">
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-12 h-12 rounded-full border-2 border-brand-primary" alt="Client" />
                                    ))}
                                </div>
                                <p className="text-sm font-bold tracking-tight">Join 500+ professionals saving tax with us.</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-4">
                                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                                    <span>ELSS Returns (Avg)</span>
                                    <span className="text-brand-secondary">15-18%</span>
                                </div>
                                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} className="h-full bg-brand-secondary" />
                                </div>
                            </div>
                            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-4 text-white/40">
                                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                                    <span>PPF Returns (Fixed)</span>
                                    <span>7.1%</span>
                                </div>
                                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: '40%' }} className="h-full bg-white/20" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Taxation;
