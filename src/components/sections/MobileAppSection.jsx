import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, BarChart2, Repeat, PlusCircle, Users, BookOpen, Bell } from 'lucide-react';

const MobileAppSection = () => {
    const features = [
        {
            title: 'Track your portfolio',
            desc: 'You can track your own portfolio from anywhere and anytime.',
            icon: <BarChart2 className="w-6 h-6" />,
            pos: 'left'
        },
        {
            title: 'Transaction in existing folio',
            desc: 'You can now invest in your existing folio with the help of Mobile App.',
            icon: <Repeat className="w-6 h-6" />,
            pos: 'left'
        },
        {
            title: 'Buy new funds',
            desc: 'Buy new funds or schemes from selected AMCs through our App.',
            icon: <PlusCircle className="w-6 h-6" />,
            pos: 'left'
        },
        {
            title: 'Group portfolio tracking',
            desc: 'You can track multiple portfolio at the same place anytime.',
            icon: <Users className="w-6 h-6" />,
            pos: 'right'
        },
        {
            title: 'Learn MF investing',
            desc: 'Learn all about investing process step wise through Mobile App.',
            icon: <BookOpen className="w-6 h-6" />,
            pos: 'right'
        },
        {
            title: 'Major events notification',
            desc: 'Get notified when our major events and sessions.',
            icon: <Bell className="w-6 h-6" />,
            pos: 'right'
        }
    ];

    return (
        <section className="py-16 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-8 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-800">Our mobile app</h2>
                    <p className="text-brand-primary/60 font-medium tracking-wide">One click solution for android mobiles</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 items-center">
                    {/* Left Features */}
                    <div className="space-y-12 lg:pr-8">
                        {features.filter(f => f.pos === 'left').map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center space-x-6 lg:flex-row-reverse lg:space-x-reverse text-left lg:text-right"
                            >
                                <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
                                    {feature.icon}
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold text-red-500">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Central Phone Mockup */}
                    <div className="relative flex justify-center py-8">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative z-10 w-[280px] h-[560px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden"
                        >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20" />
                            <img
                                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=400"
                                alt="App Interface"
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white text-center">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-500 mb-2">FinFreedom 33</p>
                                <h3 className="text-xl font-bold mb-4">Invest with Discipline</h3>
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                                    <p className="text-xs">Total Returns</p>
                                    <p className="text-xl font-bold text-green-400">+24.8%</p>
                                </div>
                            </div>
                        </motion.div>
                        {/* Background Decorations */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-3xl -z-10" />
                    </div>

                    {/* Right Features */}
                    <div className="space-y-12 lg:pl-8">
                        {features.filter(f => f.pos === 'right').map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center space-x-6"
                            >
                                <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
                                    {feature.icon}
                                </div>
                                <div className="space-y-1 text-left">
                                    <h4 className="text-lg font-bold text-red-500">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Google Play Button */}
                <div className="mt-12 flex justify-center">
                    <motion.a
                        href="#"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-black text-white px-8 py-3 rounded-xl flex items-center space-x-4 border border-white/10 shadow-2xl"
                    >
                        <div className="w-8 h-8 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
                                <path d="M5,1.5V22.5L19,12L5,1.5Z" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] uppercase font-bold tracking-widest text-white/60">Android App on</p>
                            <p className="text-xl font-bold leading-none">Google Play</p>
                        </div>
                    </motion.a>
                </div>
            </div>
        </section>
    );
};

export default MobileAppSection;
