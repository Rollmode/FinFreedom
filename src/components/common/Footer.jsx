import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../../assets/logo.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-brand-primary text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center">
                            <img src={logo} alt="FinFreedom Logo" className="h-12 w-auto object-contain brightness-0 invert" />
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Empowering individuals to achieve financial independence through disciplined investing and personalized financial solutions.
                        </p>
                        <div className="flex items-center space-x-4">
                            {[Facebook, Twitter, Linkedin, Youtube].map((Icon, idx) => (
                                <a key={idx} href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand-secondary hover:text-brand-dark transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-brand-secondary">Quick Links</h4>
                        <ul className="space-y-4 text-white/60">
                            {['Home', 'About Us', 'Mutual Funds', 'Insurance', 'Tax Planning', 'Downloads'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-white transition-colors flex items-center">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary/40 mr-2"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal / Policies */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-brand-secondary">Legal</h4>
                        <ul className="space-y-4 text-white/60">
                            {['Privacy Policy', 'Disclaimer', 'Commission Disclosure', 'Code of Conduct', 'Grievance Redressal'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-brand-secondary">Contact Us</h4>
                        <ul className="space-y-4 text-white/60">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-brand-secondary shrink-0" />
                                <span className="text-sm">405, ABC Complex, Near Highway, Ahmedabad, Gujarat - 380015</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-brand-secondary shrink-0" />
                                <span className="text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-brand-secondary shrink-0" />
                                <span className="text-sm">contact@finfreedom33.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Regulatory Disclosure */}
                <div className="border-t border-white/5 pt-8 mb-8">
                    <p className="text-[11px] text-white/40 leading-relaxed text-center italic">
                        Disclaimer: Mutual Fund investments are subject to market risks, read all scheme related documents carefully.
                        FinFreedom33 LLP is an AMFI Registered Mutual Fund Distributor (ARN-144870).
                        Registration date: 15-May-2018. Current Validity: 14-May-2024.
                    </p>
                </div>

                {/* Copyright */}
                <div className="flex flex-col md:flex-row items-center justify-between text-[13px] text-white/30 border-t border-white/5 pt-8">
                    <p>© {currentYear} FinFreedom33 LLP. All rights reserved.</p>
                    <p>Crafted for Financial Independence</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
