import React, { useState, useEffect } from 'react';

const FvsDebtCalculator = () => {
    const [amount, setAmount] = useState(100000);
    const [tenure, setTenure] = useState(5);

    // Static rates based on screenshot example or common market rates
    const debtRate = 7.77;
    const fdRate = 5.75;

    const calculateReturns = (p, r, t) => {
        return p * Math.pow(1 + (r / 100), t);
    };

    const debtReturns = calculateReturns(amount, debtRate, tenure);
    const fdReturns = calculateReturns(amount, fdRate, tenure);
    const savings = debtReturns - fdReturns;

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/5 space-y-8">
            <h3 className="text-center font-medium text-gray-600">Comparison with FD for the same investment and tenure</h3>

            <div className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Select Amount</span>
                        <input
                            type="text" value={amount} readOnly
                            className="bg-gray-50 px-3 py-1 rounded border border-gray-200 text-right font-bold w-24"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-400">1000</span>
                        <input
                            type="range" min={1000} max={100000} step={1000} value={amount}
                            onChange={(e) => setAmount(parseInt(e.target.value))}
                            className="flex-grow h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                        />
                        <span className="text-xs text-gray-400">1 Lakh</span>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Select Year</span>
                        <input
                            type="text" value={`${tenure} Years`} readOnly
                            className="bg-gray-50 px-3 py-1 rounded border border-gray-200 text-right font-bold w-24"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-400">03 Yr</span>
                        <input
                            type="range" min={3} max={10} value={tenure}
                            onChange={(e) => setTenure(parseInt(e.target.value))}
                            className="flex-grow h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                        />
                        <span className="text-xs text-gray-400">10 Yrs</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="space-y-1">
                    <p className="text-xs font-bold text-brand-secondary uppercase">Debt MF Returns</p>
                    <p className="text-lg font-bold text-gray-800">₹ {Math.round(debtReturns).toLocaleString()} ({debtRate})*</p>
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold text-brand-secondary uppercase">FD Returns</p>
                    <p className="text-lg font-bold text-gray-400">₹ {Math.round(fdReturns).toLocaleString()} ({fdRate})*</p>
                </div>
            </div>

            <div className="bg-[#005a9c] text-white p-4 rounded-md flex justify-between items-center">
                <span className="text-sm">Net Savings in Tax Payment (for not investing in FD)</span>
                <span className="font-bold">₹ {Math.round(savings).toLocaleString()}</span>
            </div>

            <div className="text-[10px] text-gray-400 space-y-1">
                <p>Assumption : </p>
                <p># Rate of Return/Interest assumed @6% | # Minimum Time Duration is 3 Years | # Investor</p>
            </div>
        </div>
    );
};

export default FvsDebtCalculator;
