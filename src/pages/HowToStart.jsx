import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, MousePointer2, Info, GraduationCap, Link as LinkIcon, FileText, Smartphone, Monitor, Play, RefreshCw, Send, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';

const HowToStart = () => {
    const [captcha, setCaptcha] = useState('9091');

    const subNav = [
        { title: 'Invest Online', icon: MousePointer2, href: '/mutual-funds/invest-online', active: false },
        { title: 'About Mutual Fund', icon: Info, href: '/mutual-funds/about', active: false },
        { title: 'How to Start Investing ?', icon: GraduationCap, href: '/mutual-funds/how-to-start', active: true },
    ];

    const kycSteps = [
        { text: 'Complete your KYC Online from our Mobile app- "FinFreedom33 LLP". Simply install the app and enter our ARN Number 144870 to proceed.', link: '#' },
        { text: 'You will be required to upload the picture of your PAN Card, Address proof and a signature on plain paper to complete our Video KYC verified with Adhaar based OTP', link: '#', linkText: '(Please check this Demo Video)' },
        { text: 'If your already a KYC or have complete your Video KYC , then you can create the transaction account from our Mobile app or Website in 3 simple steps', link: '#', linkText: '( Pl check the Demo Video)' }
    ];

    const easySteps = [
        'Login/register at our website or mobile app',
        'You can Start with any amount (as low as 500)',
        'You can select out of many options – Low Risk to Very High Risk products, like- Liquid Funds, Debt Funds, Sector Funds etc.',
        'You can invest in Lumpsum or Start monthly investments (SIP) through Auto Debit Creation.',
        'Just create an Online Transaction account on our integrated platform of India’s recognized exchange. You can start investing. No requirement of D-Mat.'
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
                        <span className="text-brand-secondary underline underline-offset-8 decoration-2">How to Start</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold text-white"
                    >
                        How to Start Investing?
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
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8 space-y-16">

                {/* Intro & KYC */}
                <div className="space-y-8">
                    <div className="prose prose-lg max-w-none text-brand-primary/70 leading-relaxed">
                        <p>
                            Generally, a beginner investor finds the mutual fund investing process a little complicated. We try to make things simple for all aspiring investors, through our hassle-free Onboarding process.
                        </p>
                    </div>

                    <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-brand-primary/5">
                        <h3 className="text-xl md:text-2xl font-bold text-brand-secondary mb-6 flex items-center">
                            <FileText className="w-6 h-6 mr-3" />
                            Please understand few key documents which are required to get On Boarded for opening a Mutual Fund trading account:
                        </h3>
                        <div className="space-y-6">
                            <p className="font-semibold text-brand-primary">You need to complete a KYC process, if not done yet. Please <a href="#" className="text-brand-accent underline">check here</a>, if your KYC OK or not.</p>
                            <ul className="space-y-4 ml-4 md:ml-8 border-l-2 border-brand-primary/10 pl-6">
                                {kycSteps.map((step, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="text-brand-primary/70 leading-relaxed text-sm md:text-base relative"
                                    >
                                        <div className="absolute -left-[31px] top-1 w-3 h-3 bg-white border-2 border-brand-secondary rounded-full" />
                                        {step.text} {step.linkText && <a href={step.link} className="text-brand-accent font-semibold hover:text-brand-secondary transition-colors block md:inline mt-1 md:mt-0">{step.linkText}</a>}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Easy Steps */}
                <div className="space-y-8">
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-brand-primary">
                        Investing in a Mutual fund is very easy and quick :
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {easySteps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="glass p-6 rounded-2xl border-brand-primary/5 hover:border-brand-accent/30 transition-all hover:-translate-y-1"
                            >
                                <CheckCircle2 className="w-8 h-8 text-brand-accent mb-4" />
                                <p className="text-brand-primary/80 font-medium">{step}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Video Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Mobile App Video */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-brand-primary flex items-center">
                            <Smartphone className="w-8 h-8 mr-3 text-brand-secondary" />
                            Watch Demo Video for Investing through our Mobile App :
                        </h3>
                        <div className="glass p-6 rounded-[2rem] space-y-6">
                            <p className="text-sm text-brand-primary/60">
                                This video will show you step to step guide for investing in mutual funds through our mobile application. You can create you account by simply putting your mobile no. and rest process will follow
                            </p>
                            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-black group cursor-pointer border border-brand-primary/10">
                                <img
                                    src="https://img.youtube.com/vi/OwSdwgsvnVQ/maxresdefault.jpg"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    alt="Mobile App Demo"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play className="w-8 h-8 text-white fill-white" />
                                    </div>
                                </div>
                                <a
                                    href="https://youtu.be/OwSdwgsvnVQ"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute inset-0 z-10"
                                />
                            </div>
                            <div className="flex flex-col space-y-2">
                                <a href="#" className="flex items-center space-x-2 text-brand-accent font-bold hover:text-brand-secondary transition-colors">
                                    <LinkIcon className="w-4 h-4" />
                                    <span>Download our Mobile App (Android): "FinFreedom33 LLP"</span>
                                </a>
                                <a href="#" className="flex items-center space-x-2 text-brand-accent font-bold hover:text-brand-secondary transition-colors">
                                    <LinkIcon className="w-4 h-4" />
                                    <span>Download our Mobile App (IOS): "FundConnect"</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Website Video */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-brand-primary flex items-center">
                            <Monitor className="w-8 h-8 mr-3 text-brand-secondary" />
                            Watch Demo Video for investing through our Website:
                        </h3>
                        <div className="glass p-6 rounded-[2rem] space-y-6">
                            <p className="text-sm text-brand-primary/60">
                                This video will show you step to step guide for investing in mutual funds through our website. You can create you account by simply putting your email and other details to proceed .
                            </p>
                            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-black group cursor-pointer border border-brand-primary/10">
                                <img
                                    src="https://img.youtube.com/vi/OwSdwgsvnVQ/maxresdefault.jpg"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    alt="Website Demo"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play className="w-8 h-8 text-white fill-white" />
                                    </div>
                                </div>
                                <a
                                    href="https://youtu.be/OwSdwgsvnVQ"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute inset-0 z-10"
                                />
                            </div>
                            <div className="flex flex-col space-y-2">
                                <a href="/signup" className="flex items-center space-x-2 text-brand-accent font-bold hover:text-brand-secondary transition-colors">
                                    <LinkIcon className="w-4 h-4" />
                                    <span>Click to create your account on our website: Sign up</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* Newsletter/Form Section */}
            <section className="py-24 max-w-4xl mx-auto px-4 md:px-8 text-center px-4">
                <div className="glass rounded-[3rem] p-8 md:p-12 border-brand-primary/5 shadow-2xl space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="space-y-3">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary">
                            Want to learn more about Mutual Funds ?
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

export default HowToStart;
