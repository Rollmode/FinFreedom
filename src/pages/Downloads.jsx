import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight, FileText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Downloads = () => {
    const [activeTab, setActiveTab] = useState('MF Forms Online');

    const tabs = [
        "MF Forms Online",
        "MF Forms Offline",
        "Income Tax Forms",
        "KYC",
        "FATCA/UBO",
        "Challan",
        "PAN",
        "Misc. Forms"
    ];

    const onlineForms = [
        {
            sl: 1,
            title: "KYC",
            statusLink: "Check status here",
            ifYes: {
                action: "Proceed to Step 2",
                details: "(Fill the IIN form)"
            },
            ifNo: {
                downloadTitle: "Download form",
                downloadSubtitle: "Individual | Non Individual",
                requirements: [
                    "Attach required documents",
                    "Self attest all documents",
                    "Sign on the form",
                    "Call us at: +91-9876543210 for collection"
                ]
            }
        },
        {
            sl: 2,
            title: "IIN form (This is one time registration form for online transaction)",
            ifYes: {
                action: "Proceed to our Login section and start investing",
                details: ""
            },
            ifNo: {
                downloadTitle: "Download form",
                requirements: [
                    "Attach a cancelled cheque",
                    "Sign the form",
                    "Send us the scanned copy at: help@finfreedom.com OR",
                    "Call to connect at: +91-9876543210"
                ]
            }
        }
    ];

    return (
        <div className="pb-32 bg-brand-light min-h-screen">
            {/* Header */}
            <section className="py-16 bg-brand-primary text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-display font-bold mb-4"
                    >
                        Visit our office or call us at <span className="text-brand-secondary">+91-9876543210</span> for <br className="hidden md:block" /> documents related to investing
                    </motion.h1>
                    <div className="text-brand-secondary/80 text-sm font-medium uppercase tracking-widest">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link> / Downloads
                    </div>
                </div>
            </section>

            {/* Description */}
            <section className="py-10 max-w-5xl mx-auto px-4 text-center">
                <p className="text-brand-primary/70 text-lg leading-relaxed max-w-4xl mx-auto">
                    We have collected all the major and important forms related to Mutual Funds, Income Tax, PAN, KYC, etc. for your need in one place so that you don't have to hassle around the whole web for the same.
                </p>
            </section>

            {/* Tabs */}
            <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
                <div className="flex flex-wrap justify-center gap-2 border-b-2 border-brand-primary/10 pb-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-t-xl font-semibold transition-all duration-300 text-sm md:text-base ${activeTab === tab
                                ? 'bg-brand-primary text-white shadow-lg translate-y-[2px]'
                                : 'text-brand-primary/60 hover:text-brand-primary hover:bg-brand-primary/5'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </section>

            {/* Tab Content */}
            <section className="max-w-7xl mx-auto px-4 md:px-8 animate-fade-in">
                {activeTab === 'MF Forms Online' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="col-span-1 p-4 border-r border-white/20 flex items-center justify-center">SL No</div>
                            <div className="col-span-3 p-4 border-r border-white/20 flex items-center">Documentation required</div>
                            <div className="col-span-3 p-4 border-r border-white/20 flex items-center">If, Yes</div>
                            <div className="col-span-5 p-4 flex items-center">If, No</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {onlineForms.map((form, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'}`}>
                                    {/* SL No */}
                                    <div className="col-span-1 p-6 md:border-r border-brand-primary/10 flex items-start justify-center font-bold text-brand-primary/50 text-xl">
                                        {form.sl}
                                    </div>

                                    {/* Documentation Required */}
                                    <div className="col-span-1 md:col-span-3 p-6 md:border-r border-brand-primary/10">
                                        <h3 className="text-xl font-bold text-brand-primary mb-2">{form.title}</h3>
                                        {form.statusLink && (
                                            <a href="#" className="inline-flex items-center text-brand-secondary hover:underline text-sm font-medium">
                                                {form.statusLink} <ExternalLink className="w-3 h-3 ml-1" />
                                            </a>
                                        )}
                                    </div>

                                    {/* If Yes */}
                                    <div className="col-span-1 md:col-span-3 p-6 md:border-r border-brand-primary/10 bg-brand-accent/5">
                                        <div className="font-semibold text-brand-primary text-lg">
                                            {form.ifYes.action}
                                        </div>
                                        {form.ifYes.details && (
                                            <div className="text-brand-primary/60 text-sm mt-1">
                                                {form.ifYes.details}
                                            </div>
                                        )}
                                    </div>

                                    {/* If No */}
                                    <div className="col-span-1 md:col-span-5 p-6 md:p-8">
                                        <div className="bg-white border border-brand-primary/10 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                                            <button className="w-full bg-[#3d8cc7] hover:bg-[#347ab0] text-white py-3 px-4 rounded-lg font-medium transition-colors mb-4 flex items-center justify-center gap-2 group-hover:scale-[1.02] shadow-brand-primary/20 shadow-lg">
                                                <Download className="w-5 h-5" />
                                                <div className="flex flex-col items-center leading-tight">
                                                    <span>{form.ifNo.downloadTitle}</span>
                                                    {form.ifNo.downloadSubtitle && (
                                                        <span className="text-xs opacity-90 font-normal">{form.ifNo.downloadSubtitle}</span>
                                                    )}
                                                </div>
                                            </button>

                                            <ul className="space-y-2">
                                                {form.ifNo.requirements.map((req, i) => (
                                                    <li key={i} className="flex items-start text-sm text-brand-primary/80">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-1.5 mr-2 shrink-0" />
                                                        <span>{req}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'MF Forms Offline' ? (
                    <div className="space-y-8 animate-fade-in">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/5">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">MF Forms Offline</h2>
                            <p className="text-brand-primary/70 leading-relaxed text-lg">
                                Investment in mutual funds at your ease in any fund house of your choice shown below. We have gathered all the common, STP, SIP forms with ARN and EUIN code attached so that you can track all your investment with us.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {[
                                { name: "360 ONE", url: "https://www.360one.com", img: "1.jpg" },
                                { name: "Abakkus", url: "https://abakkusinvest.com", img: "2.jpg" },
                                { name: "Aditya Birla Capital", url: "https://mutualfund.adityabirlacapital.com", img: "3.jpg" },
                                { name: "AngelOne", url: "https://www.angelone.in", img: "5.jpg" },
                                { name: "Axis Mutual Fund", url: "https://www.axismf.com", img: "7.jpg" },
                                { name: "Bajaj Finserv", url: "https://www.bajajamc.com", img: "8.jpg" },
                                { name: "Bank of India", url: "https://www.boimf.in", img: "10.jpg" },
                                { name: "Baroda BNP Paribas", url: "https://www.barodabnpparibasmf.in", img: "12.jpg" },
                                { name: "Canara Robeco", url: "https://www.canararobeco.com", img: "14.jpg" },
                                { name: "Capitalmind", url: "https://www.capitalmind.in", img: "15.jpg" },
                                { name: "DSP Mutual Fund", url: "https://www.dspim.com", img: "16.jpg" },
                                { name: "Edelweiss", url: "https://www.edelweissmf.com", img: "17.jpg" },
                                { name: "Franklin Templeton", url: "https://www.franklintempletonindia.com", img: "18.jpg" },
                                { name: "Groww", url: "https://groww.in", img: "19.jpg" },
                                { name: "HDFC Mutual Fund", url: "https://www.hdfcfund.com", img: "24.jpg" },
                                { name: "Helios", url: "https://www.heliosmf.com", img: "26.jpg" },
                                { name: "HSBC", url: "https://www.assetmanagement.hsbc.co.in", img: "27.jpg" },
                                { name: "ICICI Prudential", url: "https://www.icicipruamc.com", img: "28.jpg" },
                                { name: "ITI Mutual Fund", url: "https://www.itiamc.com", img: "33.jpg" },
                                { name: "Jio BlackRock", url: "https://www.jioblackrock.com", img: "34.jpg" }, // Placeholder URL
                                { name: "JM Financial", url: "https://www.jmfinancialmf.com", img: "38.jpg" },
                                { name: "Kotak Mutual Fund", url: "https://www.kotakmf.com", img: "40.jpg" },
                                { name: "LIC Mutual Fund", url: "https://www.licmf.com", img: "41.jpg" },
                                { name: "Mahindra Manulife", url: "https://www.mahindramanulife.com", img: "43.jpg" },
                                { name: "Mirae Asset", url: "https://www.miraeassetmf.co.in", img: "44.jpg" },
                                { name: "Motilal Oswal", url: "https://www.motilaloswalmf.com", img: "45.jpg" },
                                { name: "Navi", url: "https://navi.com/mutual-fund", img: "49.jpg" },
                                { name: "Nippon India", url: "https://mf.nipponindiaim.com", img: "50.jpg" },
                                { name: "NJ Mutual Fund", url: "https://www.njmutualfund.com", img: "53.jpg" },
                                { name: "Old Bridge", url: "https://www.oldbridgecapital.com", img: "54.jpg" },
                                { name: "PGIM India", url: "https://www.pgimindiamf.com", img: "55.jpg" },
                                { name: "PPFAS", url: "https://amc.ppfas.com", img: "56.jpg" },
                                { name: "Quantum", url: "https://www.quantumamc.com", img: "57.jpg" },
                                { name: "Quant", url: "https://quantmutual.com", img: "58.jpg" },
                                { name: "Samco", url: "https://www.samcomf.com", img: "59.jpg" },
                                { name: "SBI Mutual Fund", url: "https://www.sbimf.com", img: "60.jpg" },
                                { name: "Shriram", url: "https://www.shriramamc.in", img: "61.jpg" },
                                { name: "Sundaram", url: "https://www.sundarammutual.com", img: "62.jpg" },
                                { name: "Tata Mutual Fund", url: "https://www.tatamutualfund.com", img: "63.jpg" },
                                { name: "Taurus", url: "https://www.taurusmutualfund.com", img: "64.jpg" },
                                { name: "Trust Mutual Fund", url: "https://www.trustmf.com", img: "65.jpg" },
                                { name: "Union Mutual Fund", url: "https://www.unionmf.com", img: "66.jpg" },
                                { name: "UTI", url: "https://www.utimf.com", img: "67.jpg" },
                                { name: "WhiteOak", url: "https://mf.whiteoakamc.com", img: "69.jpg" },
                                { name: "Zerodha", url: "https://zerodhamund.com", img: "70.jpg" },
                            ].map((amc, idx) => {
                                const amcId = amc.img.split('.')[0];
                                const dynamicUrl = `https://amcforms.armfintech.com/selectform.php?arn=144870&sub_br=&euin=&amc=${amcId}&amcname=${encodeURIComponent(amc.name)}`;
                                return (
                                    <a
                                        key={idx}
                                        href={dynamicUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block p-4 bg-white rounded-xl border border-brand-primary/10 hover:border-brand-secondary/50 hover:shadow-lg transition-all group flex items-center justify-center h-24"
                                    >
                                        <img
                                            src={`/src/assets/${amc.img}`}
                                            alt={amc.name}
                                            className="max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "https://placehold.co/150x60?text=" + amc.name;
                                            }}
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                ) : activeTab === 'Income Tax Forms' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        {/* Header Description */}
                        <div className="p-8 border-b border-brand-primary/10">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">Income Tax Forms</h2>
                            <p className="text-brand-primary/70 leading-relaxed text-lg">
                                We have collected all the forms related to Income tax at one place, according to your needs to get relief from tax from Investment, property, etc; for your ease and to save time so that you don't have to hassle around to find each of them throughout the site.
                            </p>
                        </div>

                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="col-span-9 p-4 border-r border-white/20 flex items-center">Name</div>
                            <div className="col-span-3 p-4 flex items-center justify-center">Tax Forms</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {[
                                { name: "For Individuals having Income from Salary & Interest", form: "Form No" },
                                { name: "For Individuals and HUFs not having income from profits and gains of business or profession", form: "Form No" },
                                { name: "For Individuals & HUFs having Income from a proprietory business or profession", form: "Form No" },
                                { name: "For Presumptive Income from Business & Profession", form: "Form No" },
                                { name: "For persons other than,- (i) individual, (ii) HUF, (iii) company and (iv) person filing Form ITR-7", form: "Form No" },
                                { name: "For Companies other than companies claiming exemption under section 11", form: "Form No" },
                                { name: "For persons including companies required to furnish return under sections 139(4A) or 139(4B) or 139(4C) or 139(4D) or 139(4E) or 139(4F)", form: "Form No" },
                                { name: "Where the data of the Return of Income in Form ITR-1 (SAHAJ), ITR-2, ITR-3, ITR-4(SUGAM), ITR-5, ITR-7 filed but NOT verified electronically", form: "Form No" }
                            ].map((item, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'} hover:bg-brand-primary/5 transition-colors`}>
                                    <div className="col-span-9 p-4 md:p-6 md:border-r border-brand-primary/10 flex items-center text-brand-primary font-medium">
                                        {item.name}
                                    </div>
                                    <div className="col-span-3 p-4 md:p-6 flex items-center justify-center">
                                        <a href="#" className="text-brand-secondary hover:text-brand-primary font-semibold hover:underline flex items-center gap-1 transition-all">
                                            {item.form} <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'KYC' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        {/* Header Description */}
                        <div className="p-8 border-b border-brand-primary/10">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">KYC Forms</h2>
                            <p className="text-brand-primary/70 leading-relaxed text-lg">
                                <span className="font-bold text-brand-primary">Know your customer (KYC)</span> is the process of a business verifying the identity of its clients. Know your customer processes are also employed by companies of all sizes for the purpose of ensuring their proposed agents, consultants, or distributors are antibribery compliant.
                            </p>
                        </div>

                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="col-span-1 p-4 border-r border-white/20 flex items-center justify-center">#</div>
                            <div className="col-span-10 p-4 border-r border-white/20 flex items-center">Document Type</div>
                            <div className="col-span-1 p-4 flex items-center justify-center">Link</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {[
                                { id: 1, name: "Central KYC", link: "#" },
                                { id: 2, name: "KYC Non-Individual Form", link: "#" },
                                { id: 3, name: "Annexure KYC Non-Individual Form", link: "#" }
                            ].map((item, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'} hover:bg-brand-primary/5 transition-colors`}>
                                    <div className="col-span-1 p-4 border-r border-brand-primary/10 flex items-center justify-center font-bold text-brand-primary/50">
                                        {item.id}
                                    </div>
                                    <div className="col-span-10 p-4 md:border-r border-brand-primary/10 flex items-center text-brand-primary font-medium">
                                        {item.name}
                                    </div>
                                    <div className="col-span-1 p-4 flex items-center justify-center">
                                        <a href={item.link} className="text-red-500 hover:text-red-600 transition-transform hover:scale-110" title="Download PDF">
                                            <FileText className="w-6 h-6" /> {/* Using FileText as generic doc icon, usually PDF icon is preferred but reusing imported icon for now */}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'FATCA/UBO' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        {/* Header Description */}
                        <div className="p-8 border-b border-brand-primary/10">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">FATCA/UBO Forms</h2>
                            <p className="text-brand-primary/70 leading-relaxed text-lg">
                                <span className="font-bold text-brand-primary">Permanent Account Number (PAN)</span> is a code that acts as identification of Indians, especially those who pay Income Tax. It is a unique, 10-character alpha-numeric identifier, issued to all judicial entities identifiable under the Indian Income Tax Act 1961.
                            </p>
                        </div>

                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="col-span-1 p-4 border-r border-white/20 flex items-center justify-center">#</div>
                            <div className="col-span-10 p-4 border-r border-white/20 flex items-center">Document Type</div>
                            <div className="col-span-1 p-4 flex items-center justify-center">Link</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {[
                                { id: 1, name: "FATCA Individual Forms", link: "#" },
                                { id: 2, name: "FATCA Corporate Forms", link: "#" },
                                { id: 3, name: "UBO Forms", link: "#" }
                            ].map((item, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'} hover:bg-brand-primary/5 transition-colors`}>
                                    <div className="col-span-1 p-4 border-r border-brand-primary/10 flex items-center justify-center font-bold text-brand-primary/50">
                                        {item.id}
                                    </div>
                                    <div className="col-span-10 p-4 md:border-r border-brand-primary/10 flex items-center text-brand-primary font-medium">
                                        {item.name}
                                    </div>
                                    <div className="col-span-1 p-4 flex items-center justify-center">
                                        <a href={item.link} className="text-red-500 hover:text-red-600 transition-transform hover:scale-110" title="Download PDF">
                                            <FileText className="w-6 h-6" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'Challan' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        <div className="p-8 border-b border-brand-primary/10">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">Download Challan Forms</h2>
                        </div>

                        {/* Table Header */}
                        <div className="bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="p-3 text-center border-b border-white/20">Challan Forms</div>
                            <div className="grid grid-cols-12">
                                <div className="col-span-12 md:col-span-10 p-4 border-r border-white/20 flex items-center">Name</div>
                                <div className="col-span-12 md:col-span-2 p-4 flex items-center justify-center">Forms</div>
                            </div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {[
                                { name: "For depositing Advance tax, Self Assessment tax, Tax on Regular Assessment, Surtax, Tax on Distributed Profits of Domestic Company and Tax on Distributed income to unit holders.", form: "280" },
                                { name: "For depositing TDS/TCS by company or non company deductee.", form: "281" },
                                { name: "For depositing Securities transaction tax, Estate duty, Wealth-tax, Gift-tax, Interest-tax, Expenditure/other tax and Hotel Receipt tax.", form: "282" },
                                { name: "For depositing banking cash Transaction Tax and FBT", form: "283" },
                                { name: "For Depositing taxes under Black Money", form: "284" }
                            ].map((item, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'} hover:bg-brand-primary/5 transition-colors`}>
                                    <div className="col-span-12 md:col-span-10 p-4 md:p-6 md:border-r border-brand-primary/10 flex items-center text-brand-primary font-medium">
                                        {item.name}
                                    </div>
                                    <div className="col-span-12 md:col-span-2 p-4 md:p-6 flex items-center justify-center border-t md:border-t-0 border-brand-primary/10 bg-brand-light/10">
                                        <a href="#" className="text-blue-500 hover:text-blue-700 font-bold hover:underline transition-colors text-lg">
                                            {item.form}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'PAN' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5">
                        {/* Header Description */}
                        <div className="p-8 border-b border-brand-primary/10">
                            <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">PAN Forms</h2>
                            <p className="text-brand-primary/70 leading-relaxed text-lg">
                                <span className="font-bold text-brand-primary">Permanent Account Number (PAN)</span> is a code that acts as identification of Indians, especially those who pay Income Tax. It is a unique, 10-character alpha-numeric identifier, issued to all judicial entities identifiable under the Indian Income Tax Act 1961.
                            </p>
                        </div>

                        {/* Table Header */}
                        <div className="grid grid-cols-12 bg-[#5fa5d9] text-white font-display font-bold text-sm md:text-lg">
                            <div className="col-span-1 p-4 border-r border-white/20 flex items-center justify-center">#</div>
                            <div className="col-span-10 p-4 border-r border-white/20 flex items-center">Document Type</div>
                            <div className="col-span-1 p-4 flex items-center justify-center">Link</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-brand-primary/10">
                            {[
                                { id: 1, name: "PAN 49A New Form", link: "#" },
                                { id: 2, name: "PAN Change Form", link: "#" }
                            ].map((item, idx) => (
                                <div key={idx} className={`grid grid-cols-1 md:grid-cols-12 group ${idx % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'} hover:bg-brand-primary/5 transition-colors`}>
                                    <div className="col-span-1 p-4 border-r border-brand-primary/10 flex items-center justify-center font-bold text-brand-primary/50">
                                        {item.id}
                                    </div>
                                    <div className="col-span-10 p-4 md:border-r border-brand-primary/10 flex items-center text-brand-primary font-medium">
                                        {item.name}
                                    </div>
                                    <div className="col-span-1 p-4 flex items-center justify-center">
                                        <a href={item.link} className="text-red-500 hover:text-red-600 transition-transform hover:scale-110" title="Download PDF">
                                            <FileText className="w-6 h-6" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'Misc. Forms' ? (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-primary/5 p-8 md:p-12">
                        <h2 className="text-2xl font-display font-bold text-[#5fa5d9] mb-4">Miscellaneous Downloads</h2>
                        <p className="text-brand-primary/70 leading-relaxed text-lg mb-8 max-w-4xl">
                            We gathered all the forms and documents related to financial education, investments and disclosure here at single place.
                        </p>
                        <div className="space-y-6 bg-brand-light/30 p-8 rounded-xl border border-brand-primary/10">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-brand-secondary"></div>
                                <div className="text-brand-primary font-medium text-lg">1. Test.txt</div>
                            </div>
                            <p className="text-sm text-brand-primary/60 italic pl-5 flex items-center gap-2">
                                <span className="inline-block w-4 h-[1px] bg-brand-primary/30"></span>
                                (right click the file and click <span className="font-semibold underline">Save Target As</span>) to save the file
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="py-20 text-center bg-white rounded-2xl border-2 border-dashed border-brand-primary/10">
                        <FileText className="w-16 h-16 text-brand-primary/20 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-brand-primary mb-2">Coming Soon</h3>
                        <p className="text-brand-primary/60">Forms for {activeTab} will be available shortly.</p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Downloads;
