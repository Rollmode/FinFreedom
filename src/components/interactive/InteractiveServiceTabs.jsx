import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronRight } from 'lucide-react';
import SIPCalculator from './SIPCalculator';
import CompoundingCalculator from './CompoundingCalculator';
import FvsDebtCalculator from './FvsDebtCalculator';
import EmergencyFundCalculator from './EmergencyFundCalculator';

const InteractiveServiceTabs = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            label: 'Help me decide the right fund',
            title: 'Investing through SIP can be Highly Rewarding',
            pointTitle: 'What is SIP ?',
            points: [
                'Systematic Investment Plan (SIP) is a kind of investment scheme offered by mutual fund companies. Using SIP one can invest small amount periodically (weekly, monthly, quarterly) into a selected mutual fund.',
                'For retail investors, SIP offers a well disciplined and passive approach to investing, to create wealth in long term (using the power of compounding).',
                'Since, the amount is invested on regular intervals (usually on monthly basis), it also reduces the impact of market volatility.'
            ],
            calculator: <SIPCalculator />
        },
        {
            label: 'Invest to earn high returns',
            title: 'Equity funds can be very rewarding if invested for Long term',
            pointTitle: 'How many type of equity funds are there ?',
            points: [
                'There are 5 types of equity funds which can be chosen for long term wealth creation. However, one should evaluate the basic risk involved in each of these fund categories:',
                'ELSS',
                'Sector Funds',
                'Equity diversified',
                'Global Funds',
                'Hybrid'
            ],
            calculator: <CompoundingCalculator />
        },
        {
            label: 'Looking Alternatives to bank deposits',
            title: 'Investing money for only 3 Years. Double the returns than bank FDs at similar risk',
            pointTitle: 'Safety - Debt Funds have low credit Risk',
            points: [
                'Common risk faced by debt funds is interest rate risk with funds losing value in a rising rate scenario and vice versa.',
                'Fixed Deposits which have been locked in for long tenures also face this risk in terms of opportunity cost but there is no actual loss of value when the deposit is held to maturity.'
            ],
            calculator: <FvsDebtCalculator />
        },
        {
            label: 'Create emergency fund now',
            title: 'Most experts believe you should have enough money in your emergency fund to cover at least 6 to 8 months\' worth of living expenses.',
            pointTitle: 'Why should I maintain emergency fund ?',
            points: [
                'Most experts believe you should have enough money in your emergency fund to cover at least 6 to 8 months\' worth of living expenses. What does that look like?',
                'Start by estimating your costs for essential expenses, such as: Housing, Food, Health care (including insurance), Utilities, Transportation, Personal expenses, Debt servicing (EMIs).',
                'You don\'t need to include expenses for anything you\'d cut from your budget in the event of a job loss or major catastrophe.'
            ],
            calculator: <EmergencyFundCalculator />
        },
        {
            label: 'Help me earn tax free income',
            title: 'Maximize Your Wealth with Tax-Saving ELSS Funds',
            pointTitle: 'Why Choose ELSS for Tax Saving?',
            points: [
                'Invest up to ₹1.5 Lakhs and save tax under Section 80C of the IT Act.',
                'Lowest lock-in period of only 3 years compared to 5-15 years for other options like PPF or NSC.',
                'Highest potential returns compared to other 80C options as it invests in equity markets.',
                'Option to invest through SIP for disciplined monthly savings.'
            ],
            calculator: <CompoundingCalculator />
        }
    ];

    return (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 overflow-hidden">
            {/* Tab Navigation */}
            <div className="flex overflow-x-auto pb-4 scrollbar-hide border-b border-gray-100 mb-8">
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        className={`flex-shrink-0 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === idx ? 'text-brand-secondary' : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {tab.label}
                        {activeTab === idx && (
                            <motion.div
                                layoutId="tab-underline"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-brand-secondary"
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Text Content */}
                <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800 leading-tight">
                                {tabs[activeTab].title.split(' ').map((word, i) => (
                                    <span key={i} className={word.toLowerCase().includes('highly') || word.toLowerCase().includes('long') || word.toLowerCase().includes('bank') || word.toLowerCase().includes('emergency') || word.toLowerCase().includes('tax') ? 'text-brand-secondary' : ''}>
                                        {word}{' '}
                                    </span>
                                ))}
                            </h2>

                            <div className="bg-gray-50 p-8 rounded-2xl space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col gap-1">
                                        {[1, 2, 3].map(n => (
                                            <div key={n} className={`w-12 h-8 flex items-center justify-center rounded text-xs font-bold ${activeTab === 0 && n === 1 ? 'bg-white' : 'bg-brand-secondary/80 text-white'}`}>
                                                0{n}
                                            </div>
                                        ))}
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-800">{tabs[activeTab].pointTitle}</h4>
                                </div>

                                <div className="space-y-4">
                                    {tabs[activeTab].points.map((pt, i) => (
                                        <p key={i} className="text-sm text-gray-500 leading-relaxed font-medium">
                                            {pt.startsWith('•') ? pt : `• ${pt}`}
                                        </p>
                                    ))}
                                </div>

                                <div className="pt-6 flex items-center justify-between border-t border-gray-100">
                                    <button className="flex items-center text-[#005a9c] font-bold text-xs uppercase tracking-widest hover:underline">
                                        View Schemes & Invest Now
                                    </button>
                                    <button className="flex items-center gap-2 text-[#005a9c] text-xs font-bold uppercase tracking-widest group">
                                        Need Help?
                                        <HelpCircle className="w-4 h-4 text-brand-secondary group-hover:rotate-12 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Calculator Sidebar */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                    <div className="bg-[#005a9c]/5 p-2 rounded-[2.5rem]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                {tabs[activeTab].calculator}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteractiveServiceTabs;
