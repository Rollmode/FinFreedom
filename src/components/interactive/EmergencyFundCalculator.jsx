import React, { useState, useEffect } from 'react';

const EmergencyFundCalculator = () => {
    const [expenses, setExpenses] = useState({
        housing: 15000,
        food: 10000,
        healthcare: 2000,
        utilities: 10000,
        transportation: 3000,
        personal: 5000,
        emi: 10000
    });

    const [totalMonthly, setTotalMonthly] = useState(0);
    const [goalMonths, setGoalMonths] = useState(6);

    useEffect(() => {
        const total = Object.values(expenses).reduce((acc, curr) => acc + curr, 0);
        setTotalMonthly(total);
    }, [expenses]);

    const handleInputChange = (key, value) => {
        setExpenses(prev => ({ ...prev, [key]: parseInt(value) || 0 }));
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/5 space-y-8">
            <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-[#005a9c]">How much should you have saved?</h3>
                <p className="text-sm text-gray-500">Start by estimating your costs for essential expenses</p>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {[
                    { id: 'housing', label: 'Housing' },
                    { id: 'food', label: 'Food' },
                    { id: 'healthcare', label: 'Health Care (including insurance)' },
                    { id: 'utilities', label: 'Utilities (water, electricity, etc.)' },
                    { id: 'transportation', label: 'Transportation' },
                    { id: 'personal', label: 'Personal Expenses' },
                    { id: 'emi', label: 'Debt Servicing (EMIs) & Investments' }
                ].map(item => (
                    <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-gray-50 last:border-0">
                        <span className="text-gray-600">{item.label}</span>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-400">₹</span>
                            <input
                                type="number"
                                value={expenses[item.id]}
                                onChange={(e) => handleInputChange(item.id, e.target.value)}
                                className="w-24 px-3 py-1 bg-gray-50 rounded border-none focus:ring-1 focus:ring-brand-secondary text-right font-medium"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase">Monthly Expenses</p>
                    <p className="text-xl font-bold text-gray-800">₹ {totalMonthly.toLocaleString()}</p>
                </div>
                <div className="space-y-1 text-right">
                    <p className="text-xs font-bold text-brand-secondary uppercase">Emergency Fund Goal</p>
                    <p className="text-xl font-bold text-brand-secondary">₹ {(totalMonthly * 6).toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400">(for 6 months)</p>
                </div>
            </div>
        </div>
    );
};

export default EmergencyFundCalculator;
