import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, MousePointer2, Info, GraduationCap, PhoneOutgoing, AlertTriangle, Clock, ShoppingCart, Check } from 'lucide-react';
import Button from '../components/common/Button';

const InvestOnline = () => {
    const subNav = [
        { title: 'Invest Online', icon: MousePointer2, href: '/mutual-funds/invest-online', active: true },
        { title: 'About Mutual Fund', icon: Info, href: '/mutual-funds/about', active: false },
        { title: 'How to Start Investing ?', icon: GraduationCap, href: '/mutual-funds/how-to-start', active: false },
    ];

    const funds = [
        { name: 'Aditya Birla Sun Life Frontline Equity Fund (G)', risk: 'MODERATE RISK', category: 'EQUITY | LARGE CAP', nav: '222.2900', ytd: '0.34', m3: '9.34', m6: '31.04', y1: '-4.5', y3: '4.22', y5: '1.57', y10: '6.68', selected: true },
        { name: 'Aditya Birla Sun Life Frontline Equity Fund (G)', risk: 'MODERATE RISK', category: 'EQUITY | LARGE CAP', nav: '222.2900', ytd: '0.34', m3: '9.34', m6: '31.04', y1: '-4.5', y3: '4.22', y5: '1.57', y10: '6.68', selected: false },
        { name: 'Aditya Birla Sun Life Frontline Equity Fund (G)', risk: 'MODERATE RISK', category: 'EQUITY | LARGE CAP', nav: '222.2900', ytd: '0.34', m3: '9.34', m6: '31.04', y1: '-4.5', y3: '4.22', y5: '1.57', y10: '6.68', selected: false },
        { name: 'Aditya Birla Sun Life Frontline Equity Fund (G)', risk: 'MODERATE RISK', category: 'EQUITY | LARGE CAP', nav: '222.2900', ytd: '0.34', m3: '9.34', m6: '31.04', y1: '-4.5', y3: '4.22', y5: '1.57', y10: '6.68', selected: false },
        { name: 'Aditya Birla Sun Life Frontline Equity Fund (G)', risk: 'MODERATE RISK', category: 'EQUITY | LARGE CAP', nav: '222.2900', ytd: '0.34', m3: '9.34', m6: '31.04', y1: '-4.5', y3: '4.22', y5: '1.57', y10: '6.68', selected: false },
    ];

    const cutoffData = [
        { type: 'Liquid and overnight funds', time: '11:55 AM' },
        { type: 'Debt/Conservative Hybrid fund other than Liquid and overnight funds >= 2L', time: '12:25 PM' },
        { type: 'All other schemes other than those mentioned above >= 2L', time: '2:25 PM' },
        { type: 'Debt/Conservative Hybrid fund other than Liquid and overnight funds < 2L', time: '1:00 PM' },
        { type: 'All other schemes other than those mentioned above < 2L', time: '3:00 PM' },
    ];

    const redemptionData = [
        { type: 'Liquid and overnight', time: '1:00 PM' },
        { type: 'Debt/Conservative Hybrid fund other than Liquid and overnight funds', time: '1:00 PM' },
        { type: 'All other schemes other than those mentioned above', time: '3:00 PM' },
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
                        <span className="text-brand-secondary underline underline-offset-8 decoration-2">Invest Online</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-display font-bold text-white max-w-4xl mx-auto"
                    >
                        Looking to Invest in the most suitable Mutual Fund?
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

            {/* Fund Table Section */}
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-3xl overflow-hidden border-brand-primary/5 shadow-2xl"
                >
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-brand-light text-brand-primary text-xs uppercase font-bold tracking-wider">
                                <tr>
                                    <th className="px-6 py-5">Fund Name</th>
                                    <th className="px-6 py-5">Latest NAV</th>
                                    <th className="px-6 py-5 text-center" colSpan={7}>Returns (%)</th>
                                    <th className="px-6 py-5 text-center whitespace-nowrap">Add to Cart</th>
                                </tr>
                                <tr className="border-t border-brand-primary/5 bg-brand-light/50">
                                    <th className="px-6 py-2"></th>
                                    <th className="px-6 py-2"></th>
                                    <th className="px-2 py-2 text-[10px] text-center">YTD</th>
                                    <th className="px-2 py-2 text-[10px] text-center">3 M</th>
                                    <th className="px-2 py-2 text-[10px] text-center">6 M</th>
                                    <th className="px-2 py-2 text-[10px] text-center">1 Y</th>
                                    <th className="px-2 py-2 text-[10px] text-center">3 Y</th>
                                    <th className="px-2 py-2 text-[10px] text-center">5 Y</th>
                                    <th className="px-2 py-2 text-[10px] text-center">10 Y</th>
                                    <th className="px-6 py-2"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brand-primary/5 bg-white">
                                {funds.map((fund, idx) => (
                                    <tr key={idx} className="hover:bg-brand-secondary/5 transition-colors group">
                                        <td className="px-6 py-6 min-w-[300px]">
                                            <div className="font-bold text-brand-primary mb-1">{fund.name}</div>
                                            <div className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest">
                                                <span className="text-brand-accent">{fund.risk}</span>
                                                <span className="text-gray-300">|</span>
                                                <span className="text-brand-primary/40">{fund.category}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 font-mono font-medium text-brand-primary">{fund.nav}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.ytd}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.m3}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.m6}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-red-500">{fund.y1}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.y3}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.y5}</td>
                                        <td className="px-2 py-6 text-center text-sm font-medium text-emerald-600">{fund.y10}</td>
                                        <td className="px-6 py-6 text-center">
                                            <button className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${fund.selected ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-110' : 'bg-gray-100 text-gray-400 hover:bg-brand-primary hover:text-white'
                                                }`}>
                                                {fund.selected ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-4 h-4" />}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </section>

            {/* Helpdesk Banner */}
            <section className="py-8 max-w-7xl mx-auto px-4 md:px-8">
                <div className="relative rounded-[3rem] bg-brand-primary p-8 md:p-12 overflow-hidden shadow-2xl">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                                Our Mutual Fund Helpdesk
                            </h2>
                            <p className="text-white/80 text-lg">We are ready to help you for Online investing in Mutual Fund</p>
                            <Button className="bg-brand-secondary text-brand-dark hover:bg-brand-secondary/90 border-none px-8 py-4 rounded-2xl flex items-center space-x-3 text-lg mt-4 mx-auto md:mx-0">
                                <PhoneOutgoing className="w-5 h-5" />
                                <span>Get a call back</span>
                            </Button>
                        </div>
                        <img
                            src="https://images.unsplash.com/photo-1549421263-5ec394a5ad4c?auto=format&fit=crop&q=80&w=1000"
                            className="w-48 h-48 rounded-full border-4 border-white/20 object-cover hidden lg:block"
                            alt="Helpdesk"
                        />
                    </div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                </div>
            </section>

            {/* Info Sections */}
            <section className="py-12 max-w-7xl mx-auto px-4 md:px-8 space-y-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass p-8 rounded-[2rem] border-brand-primary/5 flex gap-6 items-start"
                >
                    <div className="p-4 bg-brand-secondary/20 rounded-2xl text-brand-secondary shrink-0">
                        <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-brand-primary">About Riskometer:</h3>
                        <p className="text-brand-primary/60 leading-relaxed text-sm">
                            Till now, the Riskometer depicted five risk areas – Low, Moderately Low, Moderate, Moderately High and High Risk. Going forward, there will be a new risk area for the MF schemes. SEBI, based on the recommendation of Mutual Fund Advisory Committee (MFAC), has reviewed the guidelines for product labeling in mutual funds and has decided to introduce, <span className="text-brand-accent font-bold">'Very High Risk'</span> as the sixth risk profile for the MF schemes w.e.f 5th October 2020.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass p-8 rounded-[2rem] border-brand-primary/5 flex gap-6 items-start"
                >
                    <div className="p-4 bg-blue-50 rounded-2xl text-blue-500 shrink-0">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-brand-primary">About Cut- off time:</h3>
                        <p className="text-brand-primary/60 leading-relaxed text-sm">
                            SEBI has decided to restore the cut-off timing for buying and selling of mutual fund units to 3 pm, effective Monday, October 19. Earlier in April, SEBI had temporarily changed the cut-off timings for buying and redeeming of mutual fund units in view of the disruptions caused by the pandemic. Latest cut-off time is given below
                        </p>
                    </div>
                </motion.div>

                {/* Cut-off Timings Table */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <h4 className="text-xl font-bold text-brand-primary flex items-center">
                            <span className="w-8 h-8 bg-brand-primary text-white rounded-lg flex items-center justify-center mr-3 text-xs uppercase">BSE</span>
                            Purchase Transactions
                        </h4>
                        <div className="glass rounded-3xl overflow-hidden border-brand-primary/5">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-brand-light text-brand-primary font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Scheme Type</th>
                                        <th className="px-6 py-4">BSE Cut-Off Timings</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-primary/5">
                                    {cutoffData.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-brand-primary/5 transition-colors">
                                            <td className="px-6 py-4 font-medium">{row.type}</td>
                                            <td className="px-6 py-4 text-brand-accent font-bold">{row.time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <h4 className="text-xl font-bold text-brand-primary flex items-center">
                            <span className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center mr-3 text-xs uppercase">BSE</span>
                            Redemption
                        </h4>
                        <div className="glass rounded-3xl overflow-hidden border-brand-primary/5">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-900 text-white font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Scheme Type</th>
                                        <th className="px-6 py-4">BSE Cut-Off</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-primary/5">
                                    {redemptionData.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-brand-primary/5 transition-colors">
                                            <td className="px-6 py-4 font-medium">{row.type}</td>
                                            <td className="px-6 py-4 text-emerald-600 font-bold">{row.time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default InvestOnline;
