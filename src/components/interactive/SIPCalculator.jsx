import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const SIPCalculator = () => {
    const [amount, setAmount] = useState(1000);
    const [roi, setRoi] = useState(8);
    const [tenure, setTenure] = useState(10);
    const [inflation, setInflation] = useState(0);
    const [futureValue, setFutureValue] = useState(0);

    useEffect(() => {
        const monthlyRate = roi / 12 / 100;
        const months = tenure * 12;
        const fv = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);

        // Adjust for inflation if needed
        const inflationAdjusted = fv / Math.pow(1 + (inflation / 100), tenure);
        setFutureValue(Math.round(inflationAdjusted));
    }, [amount, roi, tenure, inflation]);

    const Slider = ({ label, min, max, value, onChange, unit }) => (
        <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
                <label className="font-medium text-brand-primary/60">{label}</label>
                <span className="font-bold text-brand-primary">{value} {unit}</span>
            </div>
            <input
                type="range" min={min} max={max} value={value}
                onChange={(e) => onChange(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
            />
        </div>
    );

    return (
        <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8">
            {/* Controls */}
            <div className="flex-grow space-y-6">
                <h3 className="text-2xl font-bold text-[#005a9c]">SIP Estimator</h3>
                <p className="text-xs text-gray-500">Use sliders to know the value of your investment in MF Folios</p>
            </div>

            <div className="space-y-6">
                <Slider label="Choose SIP Amount" min={500} max={100000} value={amount} onChange={setAmount} unit="" />
                <Slider label="Expected ROI" min={1} max={30} value={roi} onChange={setRoi} unit="%" />
                <Slider label="Investment Tenure" min={1} max={40} value={tenure} onChange={setTenure} unit="Yrs" />
                <Slider label="Inflation" min={0} max={15} value={inflation} onChange={setInflation} unit="%" />
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Future Value of your investment</span>
                <div className="bg-[#005a9c] text-white px-4 py-3 rounded-md font-bold text-xl">
                    ₹ {futureValue.toLocaleString()}
                </div>
            </div>
        </div>
    );
};

export default SIPCalculator;
