import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, MousePointer2, Info, GraduationCap, Play, RefreshCw, Send } from 'lucide-react';
import Button from '../components/common/Button';

const AboutMutualFund = () => {
    const [captcha, setCaptcha] = useState('9071');

    const subNav = [
        { title: 'Invest Online', icon: MousePointer2, href: '/mutual-funds/invest-online', active: false },
        { title: 'About Mutual Fund', icon: Info, href: '/mutual-funds/about', active: true },
        { title: 'How to Start Investing ?', icon: GraduationCap, href: '/mutual-funds/how-to-start', active: false },
    ];

    const videos = [
        { id: '5E_LZoAGmwM', title: 'What is a Mutual Fund?' },
        { id: 'OwSdwgsvnVQ', title: 'Types of Mutual Funds' },
        { id: 'IeRSr6F2NOM', title: 'What are Equity Funds?' },
        { id: 'XEmWQgBRIwM', title: 'What are Liquid Funds?' },
        { id: 'BZPp-lXcN4o', title: 'What are Debt Funds?' },
        { id: 'W8kooE7sE84', title: 'What are Hybrid Funds?' },
    ];

    const takeaways = [
        'A mutual fund is a type of investment vehicle consisting of a portfolio of stocks, bonds, or other securities.',
        'Mutual funds give small or individual investors access to diversified, professionally managed portfolios at a low price.',
        'Mutual funds are divided into several kinds of categories, representing the kinds of securities they invest in, their investment objectives, and the type of returns they seek.',
        'Mutual funds charge annual fees (called expense ratios) and, in some cases, commissions, which can affect their overall returns.',
        'The overwhelming majority of money in employer-sponsored retirement plans goes into mutual funds.'
    ];

    return (
        <div className="pb-12 bg-white">
            {/* Header */}
            <section className="relative py-12 bg-brand-primary overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap items-center justify-center gap-3 text-white/40 text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] mb-4"
                    >
                        <Link to="/" className="hover:text-brand-secondary transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3 md:w-4 md:h-4 opacity-50" />
                        <Link to="/mutual-funds" className="hover:text-brand-secondary transition-colors">Mutual Fund</Link>
                        <ChevronRight className="w-3 h-3 md:w-4 md:h-4 opacity-50" />
                        <span className="text-brand-secondary underline underline-offset-8 decoration-2">About</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold text-white"
                    >
                        About Mutual Fund
                    </motion.h1>
                </div>
            </section>

            {/* Sub-navigation */}
            <section className="bg-white border-b border-brand-primary/5 sticky top-[80px] z-40 overflow-x-auto no-scrollbar">
                <div className="max-w-5xl mx-auto px-4 flex justify-between min-w-[500px] md:min-w-0">
                    {subNav.map((item, idx) => (
                        <Link
                            key={idx}
                            to={item.href}
                            className={`flex flex-col items-center py-5 px-6 space-y-3 border-b-4 transition-all duration-300 flex-1 ${item.active
                                    ? 'border-brand-accent text-brand-primary bg-brand-accent/5'
                                    : 'border-transparent text-gray-400 hover:text-brand-primary hover:bg-gray-50'
                                }`}
                        >
                            <item.icon className={`w-6 h-6 ${item.active ? 'text-brand-accent' : ''}`} />
                            <span className={`text-[11px] md:text-sm font-bold text-center tracking-tight leading-none whitespace-nowrap`}>
                                {item.title}
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Banner Section */}
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative rounded-[3rem] overflow-hidden shadow-2xl group h-64 md:h-96"
                >
                    <img
                        src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000"
                        alt="Mutual Funds Banner"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-r from-brand-primary/90 to-transparent flex items-center p-8 md:p-16">
                        <div className="max-w-xl space-y-4">
                            <h2 className="text-2xl md:text-5xl font-display font-bold text-white leading-tight">
                                CRICKETERS HO YA FANS, <br />
                                <span className="text-brand-secondary">HAR EK KE LIYE MUTUAL FUNDS SAHI HAI.</span>
                            </h2>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Main Content */}
            <section className="py-12 max-w-5xl mx-auto px-4 md:px-8 space-y-12">
                <div className="prose prose-lg max-w-none text-brand-primary/70 leading-relaxed text-center italic">
                    <p>
                        A mutual fund is a type of financial vehicle made up of a pool of money collected from many investors to invest in securities like stocks, bonds, money market instruments, and other assets. Mutual funds are operated by professional money managers, who allocate the fund's assets and attempt to produce capital gains or income for the fund's investors. A mutual fund's portfolio is structured and maintained to match the investment objectives stated in its prospectus.
                    </p>
                    <p className="mt-8">
                        Mutual funds give small or individual investors access to professionally managed portfolios of equities, bonds, and other securities. Each shareholder, therefore, participates proportionally in the gains or losses of the fund. Mutual funds invest in a vast number of securities, and performance is usually tracked as the change in the total market cap of the fund—derived by the aggregating performance of the underlying investments.
                    </p>
                </div>

                <div className="bg-brand-light rounded-[3rem] p-8 md:p-12 space-y-8">
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-brand-primary flex items-center">
                        <span className="w-2 h-8 bg-brand-secondary rounded-full mr-4" />
                        KEY TAKEAWAYS
                    </h3>
                    <ul className="grid grid-cols-1 gap-6">
                        {takeaways.map((item, idx) => (
                            <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/5"
                            >
                                <span className="w-6 h-6 rounded-full bg-brand-secondary/20 text-brand-secondary flex items-center justify-center text-xs font-bold mr-4 mt-1 shrink-0">
                                    {idx + 1}
                                </span>
                                <span className="text-brand-primary/80 font-medium">{item}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Video Section */}
            <section className="py-24 bg-brand-primary overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #f59e0b 0%, transparent 50%)' }} />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                            Watch these videos to learn more about Mutual Funds
                        </h2>
                        <p className="text-white/60">Expert guidance to help you understand better</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center px-4">
                        {videos.map((video, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl mb-4 border border-white/10">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                                        alt={video.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-brand-primary/40 group-hover:bg-brand-primary/20 transition-colors flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Play className="w-8 h-8 text-white fill-white" />
                                        </div>
                                    </div>
                                    <a
                                        href={`https://www.youtube.com/watch?v=${video.id}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute inset-0 z-10"
                                    />
                                </div>
                                <h3 className="text-white font-bold group-hover:text-brand-secondary transition-colors px-4">
                                    {video.title}
                                </h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter/Form Section */}
            <section className="py-24 max-w-4xl mx-auto px-4 md:px-8 text-center px-4">
                <div className="glass rounded-[3rem] p-8 md:p-12 border-brand-primary/5 shadow-2xl space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="space-y-3">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary">
                            Want to learn more about Mutual Funds?
                        </h2>
                        <p className="text-brand-primary/60">Join us for Online webinar or knowledge sessions being conducted regularly :</p>
                    </div>

                    <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="Name" className="input-field" />
                            <input type="email" placeholder="Email" className="input-field" />
                            <input type="tel" placeholder="Mobile no." className="input-field" />
                            <input type="text" placeholder="Query" className="input-field" />
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-brand-light rounded-2xl">
                            <div className="flex items-center space-x-6">
                                <div className="text-3xl font-display font-black tracking-[0.5em] text-brand-primary select-none bg-white px-6 py-2 rounded-xl shadow-inner border border-brand-primary/5">
                                    {captcha}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setCaptcha(Math.floor(1000 + Math.random() * 9000).toString())}
                                    className="p-3 text-brand-primary/40 hover:text-brand-secondary transition-colors hover:rotate-180 duration-500"
                                >
                                    <RefreshCw className="w-6 h-6" />
                                </button>
                            </div>
                            <input type="text" placeholder="Enter Code" className="input-field flex-grow" />
                        </div>

                        <Button className="w-full py-5 rounded-2xl text-lg flex items-center justify-center space-x-3 group bg-brand-primary hover:bg-brand-primary/90 text-white border-none">
                            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            <span>Submit Your Interest Now</span>
                        </Button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default AboutMutualFund;
