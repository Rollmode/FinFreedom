import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileDown, Search, FolderOpen, FileText } from 'lucide-react';

const Downloads = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        {
            name: 'Mutual Fund Forms',
            files: [
                { name: 'Common Application Form', size: '1.2 MB', type: 'PDF' },
                { name: 'SIP Auto-Debit Mandate', size: '450 KB', type: 'PDF' },
                { name: 'Redemption Request Form', size: '320 KB', type: 'PDF' },
                { name: 'Change of Bank Mandate', size: '580 KB', type: 'PDF' },
            ]
        },
        {
            name: 'Income Tax Forms',
            files: [
                { name: 'Form 15G (No TDS)', size: '890 KB', type: 'PDF' },
                { name: 'Form 15H (Senior Citizens)', size: '920 KB', type: 'PDF' },
                { name: 'Investment Declaration Form', size: '1.1 MB', type: 'PDF' },
            ]
        },
        {
            name: 'KYC Documents',
            files: [
                { name: 'Individual C-KYC Form', size: '2.5 MB', type: 'PDF' },
                { name: 'Non-Individual KYC Form', size: '3.1 MB', type: 'PDF' },
                { name: 'FATCA/UBO Declaration', size: '650 KB', type: 'PDF' },
            ]
        }
    ];

    return (
        <div className="pb-32">
            {/* Header */}
            <section className="py-20 bg-brand-primary text-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-6xl font-display font-bold"
                    >
                        Resource <span className="text-brand-secondary">Center</span>
                    </motion.h1>
                    <p className="text-white/60 text-xl max-w-2xl mx-auto">
                        Access all the necessary forms and documents in one place to streamline your investment process.
                    </p>
                </div>
            </section>

            {/* Search & List */}
            <section className="py-24 max-w-5xl mx-auto px-4 md:px-8">
                <div className="relative mb-16">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-primary/20 w-6 h-6" />
                    <input
                        type="text"
                        placeholder="Search for forms (e.g., SIP, KYC)..."
                        className="w-full pl-16 pr-8 py-6 rounded-2xl glass border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 text-lg shadow-2xl"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="space-y-12">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="space-y-6">
                            <div className="flex items-center space-x-3 border-b border-brand-primary/5 pb-4">
                                <FolderOpen className="text-brand-secondary w-6 h-6" />
                                <h2 className="text-2xl font-bold font-display text-brand-primary">{cat.name}</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {cat.files.map((file, fileIdx) => (
                                    <div
                                        key={fileIdx}
                                        className="p-6 bg-white rounded-2xl border border-brand-primary/5 hover:border-brand-primary/20 hover:shadow-xl transition-all group flex items-center justify-between"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-brand-primary/5 rounded-xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-primary">{file.name}</h4>
                                                <p className="text-xs text-brand-primary/40 font-bold uppercase tracking-widest">{file.type} • {file.size}</p>
                                            </div>
                                        </div>
                                        <button className="p-3 bg-brand-secondary/10 rounded-xl text-brand-secondary hover:bg-brand-secondary hover:text-brand-dark transition-all">
                                            <FileDown className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Downloads;
