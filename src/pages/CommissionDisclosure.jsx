import React from 'react';
import { Link } from 'react-router-dom';

const CommissionDisclosure = () => {
    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-brand-primary py-12 text-center text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Commission Disclosure</h1>
                    <p className="text-sm opacity-80"><Link to="/" className="hover:text-brand-secondary transition-colors">Home</Link> / Commission Disclosure</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16 max-w-5xl mx-auto px-4 md:px-8 text-gray-600 leading-relaxed text-sm space-y-6">
                <p>There are two type of earning model which exists in Indian Mutual Fund industry :</p>
                <ol className="list-decimal pl-5 space-y-2">
                    <li>One who charges fees and sells the fund under Direct option</li>
                    <li>Another who earns commission from the MF company and do not charge fees from clients.</li>
                </ol>

                <p className="text-justify">
                    We work under the model -2 ; we strongly believe that it is always honest to tell your clients what will you charge - Directly or Indirectly, instead of putting it under flexible mode! In order to provide a comfort to our clients in terms of our commission range being offered by various Mutual Funds under various categories. And one must know that there is a special CAP of expense to be charged by any MF company under each category.
                </p>

                {/* Table */}
                <div className="overflow-x-auto border border-brand-primary/20 rounded-lg shadow-sm mt-8">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#3d8cc7] text-white">
                                <th className="p-3 border-r border-white/20 w-16">SL No</th>
                                <th className="p-3 border-r border-white/20">Mutual Fund Type</th>
                                <th className="p-3 border-r border-white/20">Commission Method</th>
                                <th className="p-3 border-r border-white/20">Rate Range</th>
                                <th className="p-3">Paid from</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white text-gray-700">
                            <tr className="border-b border-gray-100">
                                <td className="p-3 border-r border-gray-100">1</td>
                                <td className="p-3 border-r border-gray-100">Debt</td>
                                <td className="p-3 border-r border-gray-100">Trail</td>
                                <td className="p-3 border-r border-gray-100">15 - 50 Paisa</td>
                                <td className="p-3">Portfolio Expenses charged by the AMC</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="p-3 border-r border-gray-100">2</td>
                                <td className="p-3 border-r border-gray-100">Equity</td>
                                <td className="p-3 border-r border-gray-100">Trail</td>
                                <td className="p-3 border-r border-gray-100">25 - 125 Paisa</td>
                                <td className="p-3">Portfolio Expenses charged by the AMC</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="p-3 border-r border-gray-100">3</td>
                                <td className="p-3 border-r border-gray-100">Hybrid Funds</td>
                                <td className="p-3 border-r border-gray-100">Trail</td>
                                <td className="p-3 border-r border-gray-100">25 - 125 Paisa</td>
                                <td className="p-3">Portfolio Expenses charged by the AMC</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="p-3 border-r border-gray-100">4</td>
                                <td className="p-3 border-r border-gray-100">Liquid Funds</td>
                                <td className="p-3 border-r border-gray-100">Trail</td>
                                <td className="p-3 border-r border-gray-100">01 - 05 Paisa</td>
                                <td className="p-3">Portfolio Expenses charged by the AMC</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="pt-8 space-y-2">
                    <p>Still want to know more about our commission and want to measure its worth vis- a vis our services ?</p>
                    <p>
                        Just E mail us at <a href="mailto:finfreedom33.mfdata@gmail.com" className="text-[#3d8cc7] font-bold">finfreedom33.mfdata@gmail.com</a> or call us at <span className="font-bold">+91-9327002340</span>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default CommissionDisclosure;
