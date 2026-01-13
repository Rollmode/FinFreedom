import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Landmark, PieChart, Coins, ExternalLink, Lock, TrendingUp, ShieldCheck, ArrowRight, IndianRupee } from 'lucide-react';
import Button from '../components/common/Button';

const Taxation = () => {
    // Refs for scrolling
    const calculatorRef = useRef(null);
    const elssRef = useRef(null);
    const schemesRef = useRef(null);

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Calculator State
    const [investmentAmount, setInvestmentAmount] = useState(1000);

    // Calculate tax savings
    const calculateSavings = (amount, slab) => {
        const percent = parseInt(slab) / 100;
        return Math.floor(amount * percent);
    };

    return (
        <div className="pb-32 bg-gray-50">
            {/* Hero Section */}
            <section className="bg-[#f0f4f9] pt-12 pb-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-8">
                        Don't let TAXES BITE into your earnings
                    </h1>

                    {/* Placeholder for the illustration - Using an icon combination for now */}
                    <div className="flex justify-center mb-8">
                        <div className="relative w-48 h-48">
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="absolute inset-0 flex items-center justify-center z-10"
                            >
                                <Coins className="w-32 h-32 text-brand-secondary" />
                            </motion.div>
                            <div className="absolute bottom-0 w-full h-4 bg-black/10 rounded-full blur-md mx-auto"></div>
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">
                        Save your tax
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                        Last minute tax planning often leads to bad decisions. One that can lock up your money for years or make your money grow at snail's pace.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => scrollToSection(calculatorRef)}
                            className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-6 rounded shadow-md font-medium transition-colors"
                        >
                            How much you can save
                        </button>
                        <button
                            onClick={() => scrollToSection(elssRef)}
                            className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-6 rounded shadow-md font-medium transition-colors"
                        >
                            Where to invest
                        </button>
                        <button
                            onClick={() => scrollToSection(schemesRef)}
                            className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-6 rounded shadow-md font-medium transition-colors"
                        >
                            Top tax saving schemes
                        </button>
                    </div>
                </div>
            </section>

            {/* Savings Calculator Section */}
            <section ref={calculatorRef} className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-12">
                        Check how much you can save
                    </h2>

                    <div className="mb-12">
                        <div className="text-5xl md:text-6xl font-bold text-[#5fa5d9] mb-8 flex items-center justify-center">
                            <span className="text-4xl mr-2">₹</span> {investmentAmount.toLocaleString()}
                        </div>

                        <div className="max-w-xl mx-auto">
                            <input
                                type="range"
                                min="500"
                                max="150000"
                                step="500"
                                value={investmentAmount}
                                onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                                <span>₹ 500</span>
                                <span>Select your investment amount</span>
                                <span>₹ 1,50,000</span>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-600 mb-8 text-lg">Depending on your tax-slab, your savings under Sec 80</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
                        <div>
                            <div className="text-3xl font-bold text-gray-800 mb-1">
                                Rs {calculateSavings(investmentAmount, 5).toLocaleString()}
                            </div>
                            <div className="text-[#5fa5d9] font-medium">If you are in 5% Slab</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-gray-800 mb-1">
                                Rs {calculateSavings(investmentAmount, 20).toLocaleString()}
                            </div>
                            <div className="text-[#5fa5d9] font-medium">If you are in 20% Slab</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-gray-800 mb-1">
                                Rs {calculateSavings(investmentAmount, 30).toLocaleString()}
                            </div>
                            <div className="text-[#5fa5d9] font-medium">If you are in 30% Slab</div>
                        </div>
                    </div>

                    <button
                        onClick={() => scrollToSection(schemesRef)}
                        className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-8 rounded shadow-md font-medium transition-all hover:scale-105"
                    >
                        Select Schemes to Invest
                    </button>
                </div>
            </section>

            {/* ELSS Info Section */}
            <section ref={elssRef} className="py-20 bg-[#f8fafc]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-brand-primary mb-4">Save smartly through ELSS</h2>
                        <p className="text-gray-500">Equity linked saving schemes</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-20">
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 mb-4 text-[#f59e0b]">
                                <Coins className="w-full h-full" />
                            </div>
                            <p className="font-medium text-gray-700">Save tax</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 mb-4 text-brand-primary">
                                <Lock className="w-full h-full" />
                            </div>
                            <p className="font-medium text-gray-700">Lowest lock-in period</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 mb-4 text-[#ef4444]">
                                <TrendingUp className="w-full h-full" />
                            </div>
                            <p className="font-medium text-gray-700">Returns are linked to<br />stock market and are tax free</p>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <p className="text-xs text-gray-500 max-w-4xl mx-auto leading-relaxed">
                            Equity Linked Savings Schemes (ELSS) is a mutual fund investment tool that helps you save income tax under Section 80C. Unlike other tax saving avenues, ELSS has the shortest lock-in period of just 3 years. It also has the potential to earn higher returns than most other tax-saving options as most of the portfolio is invested in the stock market.
                        </p>
                    </div>

                    <h3 className="text-xl font-bold text-center text-gray-700 mb-6">ELSS MF Schemes vs other Tax Saving Schemes</h3>

                    {/* Comparison Table */}
                    <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-100 mb-12">
                        <table className="w-full text-sm text-center">
                            <thead>
                                <tr className="bg-[#3d8cc7] text-white">
                                    <th className="p-4 border-r border-white/20"></th>
                                    <th className="p-4 border-r border-white/20">ELSS</th>
                                    <th className="p-4 border-r border-white/20">Tax saving FD</th>
                                    <th className="p-4 border-r border-white/20">ULIP</th>
                                    <th className="p-4 border-r border-white/20">NSC</th>
                                    <th className="p-4 border-r border-white/20">PPF</th>
                                    <th className="p-4">CPF</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr className="border-b border-gray-100">
                                    <td className="p-4 font-bold text-gray-700 bg-gray-50 text-left">Lock in period</td>
                                    <td className="p-4 text-brand-primary font-bold">3 years</td>
                                    <td className="p-4">5 years</td>
                                    <td className="p-4">5 years</td>
                                    <td className="p-4">5-10 years</td>
                                    <td className="p-4">15 years</td>
                                    <td className="p-4 text-xs">Till termination of<br />employment</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="p-4 font-bold text-gray-700 bg-gray-50 text-left">Taxation Aspect</td>
                                    <td className="p-4 text-xs">capital gains are tax-free<br />upto 1 lakh</td>
                                    <td className="p-4 text-xs">Interest is taxable as per<br />your Tax slab</td>
                                    <td className="p-4 text-xs">Maturity returns are taxed<br />as equities</td>
                                    <td className="p-4 text-xs">Interest is taxable as per<br />your Tax slab</td>
                                    <td className="p-4 font-bold">Interest is tax-free</td>
                                    <td className="p-4 font-bold">Interest is tax-free**</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-gray-700 bg-gray-50 text-left">Returns (p.a.)</td>
                                    <td className="p-4 font-bold text-green-600">Market linked</td>
                                    <td className="p-4">6-7%</td>
                                    <td className="p-4">Market linked</td>
                                    <td className="p-4">8.0%<br /><span className="text-[10px] text-gray-400">(From 29-01-24)</span></td>
                                    <td className="p-4">8.0%<br /><span className="text-[10px] text-gray-400">(From 29-01-24)</span></td>
                                    <td className="p-4">8.05%<br /><span className="text-[10px] text-gray-400">(From 29-01-24)</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={() => scrollToSection(schemesRef)}
                            className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-8 rounded shadow-md font-medium transition-all hover:scale-105"
                        >
                            Click for list
                        </button>
                    </div>
                </div>
            </section>

            {/* Schemes List Section */}
            <section ref={schemesRef} className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-700 text-center mb-12">
                        Choose ELSS and don't miss the tax-saving deadline
                    </h2>

                    {/* Investment Type Toggle Header */}
                    <div className="bg-[#3d8cc7] text-white rounded-t-lg p-3 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="font-medium text-sm md:text-base">Choose your investment type to show the scheme</div>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="investmentType" defaultChecked className="w-4 h-4 text-brand-secondary focus:ring-brand-secondary" />
                                <span className="font-medium">Lumpsum</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="investmentType" className="w-4 h-4 text-brand-secondary focus:ring-brand-secondary" />
                                <span className="font-medium">SIP Investment</span>
                            </label>
                        </div>
                    </div>

                    {/* Table Header */}
                    <div className="bg-gray-200 text-gray-800 text-xs font-bold border-x border-gray-300">
                        <div className="grid grid-cols-12 items-center text-center">
                            <div className="col-span-1 p-3 border-r border-gray-300">Select</div>
                            <div className="col-span-3 p-3 border-r border-gray-300 text-left">Scheme name</div>
                            <div className="col-span-1 p-3 border-r border-gray-300">Latest Nav</div>
                            <div className="col-span-1 p-3 border-r border-gray-300">Return(%)<br />3 Months</div>
                            <div className="col-span-1 p-3 border-r border-gray-300">Return(%)<br />6 Months</div>
                            <div className="col-span-1 p-3 border-r border-gray-300">Return(%)<br />1 Year</div>
                            <div className="col-span-1 p-3 border-r border-gray-300">Return(%)<br />3 Years</div>
                            <div className="col-span-2 p-3 border-r border-gray-300">Enter Amount</div>
                            <div className="col-span-1 p-3">Debit Date</div>
                        </div>
                    </div>

                    {/* Table Rows */}
                    <div className="border border-t-0 border-gray-300 shadow-sm bg-white">
                        {[
                            { name: "Quant Tax Plan", nav: "283.45", r3m: "12.5", r6m: "18.2", r1y: "32.40", r3y: "28.50" },
                            { name: "SBI Long Term Equity Fund", nav: "156.20", r3m: "8.4", r6m: "14.1", r1y: "26.10", r3y: "24.20" },
                            { name: "DSP Tax Saver Fund", nav: "98.45", r3m: "7.2", r6m: "11.5", r1y: "21.80", r3y: "19.50" },
                            { name: "Mirae Asset Tax Saver Fund", nav: "45.60", r3m: "6.8", r6m: "10.2", r1y: "20.40", r3y: "18.90" },
                            { name: "IDFC Tax Advantage (ELSS) Fund", nav: "112.30", r3m: "6.5", r6m: "9.8", r1y: "19.80", r3y: "18.20" },
                        ].map((scheme, idx) => (
                            <div key={idx} className={`grid grid-cols-12 text-xs items-center border-b border-gray-200 hover:bg-gray-50 transition-colors`}>
                                <div className="col-span-1 p-3 border-r border-gray-200 flex justify-center">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#3d8cc7] focus:ring-[#3d8cc7]" />
                                </div>
                                <div className="col-span-3 p-3 border-r border-gray-200 font-semibold text-gray-700 text-left">
                                    {scheme.name}
                                </div>
                                <div className="col-span-1 p-3 border-r border-gray-200 text-center text-gray-600">
                                    {scheme.nav}
                                </div>
                                <div className="col-span-1 p-3 border-r border-gray-200 text-center text-gray-600">
                                    {scheme.r3m}
                                </div>
                                <div className="col-span-1 p-3 border-r border-gray-200 text-center text-gray-600">
                                    {scheme.r6m}
                                </div>
                                <div className="col-span-1 p-3 border-r border-gray-200 text-center text-gray-600">
                                    {scheme.r1y}
                                </div>
                                <div className="col-span-1 p-3 border-r border-gray-200 text-center text-gray-600">
                                    {scheme.r3y}
                                </div>
                                <div className="col-span-2 p-3 border-r border-gray-200 text-center">
                                    <input type="text" placeholder="Amount" className="w-full px-2 py-1 border border-gray-300 rounded text-center text-xs focus:outline-none focus:border-[#3d8cc7]" />
                                </div>
                                <div className="col-span-1 p-3 text-center">
                                    <input type="date" className="w-full px-1 py-1 border border-gray-300 rounded text-[10px] focus:outline-none focus:border-[#3d8cc7]" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-center pb-8 border-b border-gray-200">
                        <a href="#" className="bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-2 px-8 rounded shadow-md font-bold transition-all transform hover:scale-105">
                            Save to cart
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Taxation;
