import React, { useState, useEffect } from 'react';

const CompoundingCalculator = () => {
    const [principal, setPrincipal] = useState(100000);
    const [roi, setRoi] = useState(15);
    const [tenure, setTenure] = useState(20);
    const [frequency, setFrequency] = useState(1); // 1 = Annual
    const [result, setResult] = useState(0);

    useEffect(() => {
        // Formula: A = P(1 + r/n)^(nt)
        const n = frequency;
        const r = roi / 100;
        const t = tenure;
        const amount = principal * Math.pow(1 + r / n, n * t);
        setResult(amount.toFixed(2));
    }, [principal, roi, tenure, frequency]);

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/5 text-center space-y-8">
            <h3 className="text-xl font-bold text-gray-800">Check the power of Long term compounding</h3>

            <div className="flex flex-col items-center space-y-6">
                <div className="text-4xl md:text-5xl font-bold text-[#005a9c]">
                    ₹ {principal.toLocaleString()}
                </div>

                <div className="flex flex-wrap justify-center items-center gap-4 text-gray-600">
                    <span>With an average ROI of</span>
                    <div className="bg-[#005a9c] text-white px-3 py-1 rounded-md font-bold">
                        {roi} %
                    </div>
                    <span>per annum and</span>
                </div>

                <div className="flex flex-wrap justify-center gap-4 w-full">
                    <select
                        className="bg-gray-100 px-4 py-2 rounded-md text-sm border-none outline-none cursor-pointer"
                        onChange={(e) => setFrequency(parseInt(e.target.value))}
                    >
                        <option value="1">Annual Compounding</option>
                        <option value="2">Half Yearly Compounding</option>
                        <option value="4">Quarterly Compounding</option>
                        <option value="12">Monthly Compounding</option>
                    </select>

                    <select
                        className="bg-gray-100 px-4 py-2 rounded-md text-sm border-none outline-none cursor-pointer"
                        onChange={(e) => setTenure(parseInt(e.target.value))}
                        value={tenure}
                    >
                        {[5, 10, 15, 20, 25, 30].map(yr => (
                            <option key={yr} value={yr}>Investment Period of {yr} Years</option>
                        ))}
                    </select>
                </div>

                <div className="pt-8">
                    <p className="text-gray-500 mb-2">Will become</p>
                    <p className="text-4xl md:text-5xl font-bold text-[#005a9c]">
                        ₹ {Number(result).toLocaleString()}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CompoundingCalculator;
