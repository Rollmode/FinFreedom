import React from 'react';
import { Link } from 'react-router-dom';

const Disclaimer = () => {
    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-brand-primary py-12 text-center text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Disclaimer and Limitation of Liability</h1>
                    <p className="text-sm opacity-80"><Link to="/" className="hover:text-brand-secondary transition-colors">Home</Link> / Disclaimer</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16 max-w-5xl mx-auto px-4 md:px-8 text-justify text-gray-600 leading-relaxed text-sm space-y-6">
                <p>
                    <span className="text-red-500 font-bold">www.finfreedom33.com</span> is an online information and transaction portal for their AMFI registered firm named : <strong>FinFreedom33 LLP</strong>
                </p>
                <p>
                    We follow the basic code of ethics as guided by SEBI and to be followed by all MF Distributors – AGNI (AMFI Guidelines and Norms for Intermediaries).
                </p>

                <h3 className="font-bold text-gray-800 pt-4">Below are the latest guidelines under AGNI:</h3>

                <ol className="list-decimal pl-5 space-y-4">
                    <li>No splitting of applications to earn higher transaction charges/commissions</li>
                    <li>Intermediaries to keep themselves abreast with the developments relating to the mutual fund industry as also changes in the scheme information and information on mutual fund / AMC like changes in fundamental attributes, changes in controlling interest, loads, liquidity provisions, and other material aspects and deal with the investors appropriately having regard to the up to date information.</li>
                    <li>To protect the investors from potential fraudulent activities, intermediary to take reasonable steps to ensure that the investor's address and contact details filled in the mutual fund application form are investor's own details, and not of any third party. Where the required information is not available in the application form, intermediary should make reasonable efforts to obtain accurate and updated information from the investor. Intermediaries to abstain from filling wrong / incorrect information or information of their own or of their employees: officials or agents as the investor's address and contact details in the application form, even if requested by the investor to do so. Intermediary should abstain from tampering in any way with the application form submitted by the investor, including inserting, deleting or modifying any information in the application form provided by the investor.</li>
                    <li>Intermediaries including the sales personnel of intermediaries engaged in sales/marketing shall obtain NISM certification and register themselves with AMFI and obtain an Employee Unique Identification Number (EUIN) from AMFI apart from AMFI Registration Number (ARN). The Intermediaries shall ensure that the employees quote the EUIN in the Application Form for investments. The NISM certification and AMFI registration shall be renewed on timely basis. Employees in other functional areas should also be encouraged to obtain the same certification.</li>
                    <li>Intermediaries shall comply with the Know Your Distributor (KYD) norms issued by AMFI.</li>
                    <li>Co-operate with and provide support to AMCs, AMFI, competent regulatory authorities, Due Diligence Agencies (as applicable) in relation to the activities of the intermediary or any regulatory requirement and matters connected thereto.</li>
                    <li>Provide all documents of its investors in terms of the Anti-Money Laundering/Combating Financing of Terrorism requirements, including KYC documents / Power of Attorney/investor's agreement(s), etc. with intermediaries as may be required by AMCs from time to time.</li>
                    <li>Be diligent in attesting/certifying investor documents and performing In Person Verification (IPV) of investor's for the KYC process in accordance with the guidelines prescribed by AMFI / KYC Registration Agency (KRA) from time to time.</li>
                    <li>Intimate the AMC and AMFI any changes in the intermediary's status, constitution, address, contact details or any other information provided at the time of obtaining AMFI Registration.</li>
                    <li>Observe high standards of ethics, integrity and fairness in all its dealings with all parties – investors, Mutual Funds/AMCs, Registrars & Transfer Agents and other intermediaries. Render at all times high standards of service, exercise due diligence and ensure proper care.</li>
                    <li>Intermediaries satisfying the criteria specified by SEBI for due diligence exercise shall maintain the requisite documentation in respect of the “Advisory” or “Execution Only” services provided by them to the investors.</li>
                    <li>Intermediaries shall refund to AMCs, either by set off against future commissions or payment, all incentives of any nature, including commissions received, that are subject to claw-back as per SEBI regulations or the terms and conditions issued by respective AMC.</li>
                    <li>In respect of purchases (including switch-ins) into any fund w.e.f. January 1, 2013, in the event of any switches from Regular Plan (Broker Plan) to Direct Plan, all upfront commissions paid to distributors shall be liable to complete and / or proportionate claw-back.</li>
                    <li>Do not indulge in fraudulent or unfair trade practices of any kind while selling units of schemes of any mutual fund. Selling of units of schemes of any mutual fund by any intermediary directly or indirectly by making false or misleading statement, concealing or omitting material facts of the scheme, concealing the associated risk factors of the schemes or not taking reasonable care to ensure suitability of the scheme to the investor will be construed as fraudulent/unfair trade practice.</li>
                </ol>

                <p className="border-t pt-6 mt-6">
                    Besides this , we would like to declare that we do not guarantee any returns in any of our fund recommendations. We advice all our investors to read the offer documents before investing and compulsorily make them understand that Mutual Funds are subject to market Risk and there is no guarantee that the past returns will be repeated in the future
                </p>
            </section>
        </div>
    );
};

export default Disclaimer;
