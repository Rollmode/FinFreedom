import React from 'react';
import { motion } from 'framer-motion';

const RiskEducationSection = () => {
    const categories = [
        { label: 'Large cap Fund', color: 'bg-red-500' },
        { label: 'Mid & Small cap Fund', color: 'bg-blue-500' },
        { label: 'Balanced Fund', color: 'bg-green-500' }
    ];

    const PieChartIcon = ({ activeIndex }) => (
        <div className="relative w-24 h-24">
            <svg viewBox="0 0 32 32" className="w-full h-full transform -rotate-90">
                <circle
                    cx="16" cy="16" r="14"
                    fill="none" stroke="#e5e7eb" strokeWidth="4"
                />
                <circle
                    cx="16" cy="16" r="14"
                    fill="none" stroke={activeIndex === 0 ? '#ef4444' : (activeIndex === 1 ? '#3b82f6' : '#22c55e')}
                    strokeWidth="4"
                    strokeDasharray="25 100"
                    className="transition-all duration-1000"
                />
            </svg>
        </div>
    );

    return (
        <section className="py-16 relative overflow-hidden bg-gray-50/50">
            {/* Stylized Background Pie Chart */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.03] pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="50 50" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="1" />
                    <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="1" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-8">
                <div className="space-y-4">
                    <p className="text-xl md:text-2xl font-bold tracking-tight text-gray-800">Taking Risk with</p>
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-red-500">Equity Mutual Fund</h2>
                    <p className="text-xl md:text-2xl text-gray-800 font-medium">Is necessary and essential for good portfolio</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="flex flex-col items-center space-y-6"
                        >
                            <div className="relative group">
                                <div className="absolute inset-0 bg-white rounded-full scale-110 shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                                <div className="relative z-10 p-4">
                                    <PieChartIcon activeIndex={idx} />
                                </div>
                            </div>
                            <p className="text-lg font-bold text-gray-800 tracking-wide uppercase">{cat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RiskEducationSection;
