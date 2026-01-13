import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, MousePointer2, Info, GraduationCap, PhoneOutgoing, AlertTriangle } from 'lucide-react';
import Button from '../components/common/Button';

const MutualFunds = () => {
    const features = [
        {
            title: 'Invest Online',
            desc: 'Choose your scheme as per your requirement and invest online and fulfil your requirements',
            icon: MousePointer2,
            color: 'text-orange-500',
            bg: 'bg-orange-50',
            link: '/mutual-funds/invest-online'
        },
        {
            title: 'About Mutual Fund',
            desc: 'Mutual fund is a trust that collects money from a number of investors who share a common investment objective',
            icon: Info,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            link: '/mutual-funds/about'
        },
        {
            title: 'How to Start Investing ?',
            desc: 'Learn all about Mutual Fund investments with our experts and start investment to fulfil your requirements',
            icon: GraduationCap,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
            link: '/mutual-funds/how-to-start'
        }
    ];

    const riskTable = [
        { label: 'Low', type: 'Conservative', persona: "Investor's top priority is the safety of capital. She/he is willing to accept relatively low returns against a low risk of principal." },
        { label: 'Moderately Low', type: 'Moderately Conservative', persona: "An investor is willing to accept a small level of risk in exchange for some potential returns over a medium to long-term." },
        { label: 'Moderate', type: 'Moderate', persona: "An investor can tolerate a moderate level of risk in exchange for relatively higher potential returns over a medium to long-term." },
        { label: 'Moderately High', type: 'Moderately Aggressive', persona: "Investor is keen to accept a relatively higher risk to maximize potential returns over the medium to long-term." },
        { label: 'High Risk', type: 'Aggressive', persona: "Investor is willing to accept a significant risk to maximize potential returns over the long terms and is aware that she/he may lose a significant part of the capital." },
        { label: 'Very High Risk', type: 'Very Aggressive', persona: "Investor is willing to accept a significant high risk to maximize potential returns over the long terms and is aware that she/he may lose a significant part of the capital." },
    ];

    return (
        <div className="pb-12">
            {/* Header */}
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
                        <span className="text-brand-secondary">Mutual Fund</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-display font-bold text-white"
                    >
                        Mutual Fund
                    </motion.h1>
                </div>
            </section>

            {/* Introductory Content */}
            <section className="py-12 max-w-5xl mx-auto px-4 md:px-8 text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <p className="text-brand-primary/80 text-lg leading-relaxed">
                        Since the universe of mutual funds is vast with hundreds of funds out there, investors can use the <span className="text-brand-primary font-bold">new riskometer</span> provided by SEBI, to choose schemes which are in sync with their risk appetite. This meter is especially useful to investors who are new to the world of mutual funds and is not clear about the scheme matching their <span className="text-brand-accent font-bold">RISK PROFILE</span>.
                    </p>
                    <p className="text-brand-primary/60 italic">
                        However, it is essential to note that the riskometer can give an overall idea of the risk level, there are many other factors involved that should be considered while selecting a fund and a riskometer should not be the sole indicator.
                    </p>
                </motion.div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass p-8 rounded-[2.5rem] border-brand-primary/5 hover:shadow-2xl transition-all duration-500 group flex flex-col items-center text-center space-y-6"
                        >
                            <div className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <feature.icon className={`w-8 h-8 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-brand-primary">{feature.title}</h3>
                            <p className="text-sm text-brand-primary/60 leading-relaxed flex-grow">
                                {feature.desc}
                            </p>
                            <Link to={feature.link} className="text-brand-secondary font-bold text-xs uppercase tracking-widest flex items-center group-hover:translate-x-1 transition-transform">
                                Click here <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Riskometer Table Section */}
            <section className="py-12 bg-brand-light/50">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="glass rounded-[2rem] overflow-hidden border-brand-primary/5 shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-brand-primary text-white">
                                    <tr>
                                        <th className="px-6 py-4 font-display font-bold whitespace-nowrap">Schemes with Riskometer label</th>
                                        <th className="px-6 py-4 font-display font-bold whitespace-nowrap">Suitable Investor Type</th>
                                        <th className="px-6 py-4 font-display font-bold">Investor Persona</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-primary/5">
                                    {riskTable.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-brand-secondary/5 transition-colors">
                                            <td className="px-6 py-4 font-bold text-brand-primary">{row.label}</td>
                                            <td className="px-6 py-4 text-brand-primary/80">{row.type}</td>
                                            <td className="px-6 py-4 text-sm text-brand-primary/60 leading-relaxed">{row.persona}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Helpdesk Banner */}
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative rounded-[3rem] bg-linear-to-r from-red-500 to-orange-400 p-8 md:p-12 overflow-hidden shadow-2xl"
                >
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                                Our Mutual Fund Helpdesk
                            </h2>
                            <p className="text-white/90 text-lg md:text-xl font-medium">
                                We are ready to help you for Online investing in Mutual Fund
                            </p>
                            <Button className="bg-brand-dark text-white hover:bg-brand-dark/90 px-8 py-4 rounded-2xl flex items-center space-x-3 text-lg border-none shadow-xl mt-4">
                                <PhoneOutgoing className="w-5 h-5" />
                                <span>Get a call back</span>
                            </Button>
                        </div>
                        <div className="hidden lg:block relative group">
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl animate-pulse" />
                            <img
                                src="https://images.unsplash.com/photo-1549421263-5ec394a5ad4c?auto=format&fit=crop&q=80&w=2000"
                                alt="Helpdesk"
                                className="w-64 h-64 object-cover rounded-full border-4 border-white/30 shadow-2xl relative z-10"
                            />
                        </div>
                    </div>
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 -z-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 -z-0 w-64 h-64 bg-black/5 rounded-full blur-2xl -translate-x-1/4 translate-y-1/4" />
                </motion.div>
            </section>

            {/* Disclaimer Footer Section */}
            <section className="mt-12 py-12 bg-brand-dark text-white/60 text-sm overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 relative z-10">
                    <div className="flex flex-col items-center space-y-4 text-center">
                        <div className="flex items-center space-x-2 text-brand-secondary font-bold uppercase tracking-[0.2em] text-xs">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Disclaimer</span>
                        </div>
                        <div className="w-20 h-0.5 bg-brand-secondary/30 rounded-full" />
                    </div>

                    <div className="space-y-4 text-center max-w-4xl mx-auto leading-relaxed">
                        <p>
                            <span className="text-brand-secondary font-bold">www.finfreedom33.com</span> is an online website of <span className="text-white font-medium">Fin Freedom33 LLP</span> who is registered vide <span className="text-red-400 font-bold">ARN-14670</span> as an AMFI Registered Mutual Fund Distributor.
                        </p>
                        <p>
                            The said website is intends to provide educative and informative details related to investments and also provide online transaction facility in Mutual Funds. We do not charge any fees for these calculators and information, because we earn our commissions from the Mutual Fund companies. The website does not guarantee any returns or financial goal success by any means.
                        </p>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left space-y-1">
                            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Grievance Officer Details</p>
                            <p><span className="text-white">Name:</span> Aditya Harshadkumar Bhavsar</p>
                            <p><span className="text-white">Contact:</span> 8866858679 | <span className="text-white">Email:</span> aditya@finfreedom33.com</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-tighter font-bold">
                            <Link to="#" className="hover:text-brand-secondary transition-colors">Privacy Policy</Link>
                            <Link to="#" className="hover:text-brand-secondary transition-colors">Disclaimer</Link>
                            <Link to="#" className="hover:text-brand-secondary transition-colors">Commission Disclosure</Link>
                            <Link to="#" className="hover:text-brand-secondary transition-colors">Code of Conduct</Link>
                            <Link to="#" className="hover:text-brand-secondary transition-colors">SID/SAI/KIM</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MutualFunds;
