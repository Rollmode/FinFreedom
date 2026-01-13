import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import logo from '../../assets/logo.png';

const NavLink = ({ href, children, dropdownItems }) => {
    const [isOpen, setIsOpen] = useState(false);

    if (dropdownItems) {
        return (
            <div
                className="relative group"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <button className="flex items-center space-x-1 px-4 py-2 rounded-lg hover:bg-brand-primary/5 transition-colors font-medium text-brand-primary">
                    <span>{children}</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute left-0 mt-2 w-56 glass rounded-2xl overflow-hidden z-50 p-2"
                        >
                            {dropdownItems.map((item, idx) => (
                                <Link
                                    key={idx}
                                    to={item.href}
                                    className="block px-4 py-3 text-sm rounded-xl hover:bg-brand-primary hover:text-white transition-all"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <Link
            to={href}
            className="px-3 py-2 rounded-lg hover:bg-brand-primary/5 transition-colors font-medium text-brand-primary text-sm whitespace-nowrap"
        >
            {children}
        </Link>
    );
};

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Mutual Funds', href: '/mutual-funds' },
        { label: 'Insurance', href: '/insurance' },
        { label: 'Taxation', href: '/services/taxation' },
        { label: 'Downloads', href: '/downloads' },
        { label: 'Contact Us', href: '/contact' },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                isScrolled ? "py-4 glass border-white/20 shadow-lg" : "py-6 bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center">
                    <img src={logo} alt="FinFreedom Logo" className="h-12 w-auto object-contain" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center space-x-2">
                    {navLinks.map((link, idx) => (
                        <NavLink key={idx} {...link}>{link.label}</NavLink>
                    ))}
                </div>

                {/* Auth Buttons */}
                <div className="hidden lg:flex items-center space-x-4">
                    <Link to="/login" className="flex items-center space-x-2 px-4 py-2 text-brand-primary font-semibold hover:text-brand-accent transition-colors">
                        <User className="w-5 h-5" />
                        <span>Login</span>
                    </Link>
                    <Link to="/signup" className="btn-primary">
                        Start Journey
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden p-2 text-brand-primary"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="p-4 space-y-4">
                            {navLinks.map((link, idx) => (
                                <div key={idx}>
                                    <Link to={link.href} className="block py-2 text-lg font-medium text-brand-primary">
                                        {link.label}
                                    </Link>
                                    {link.dropdownItems && (
                                        <div className="pl-4 mt-2 space-y-2 border-l-2 border-brand-primary/10">
                                            {link.dropdownItems.map((item, id) => (
                                                <Link key={id} to={item.href} className="block py-2 text-brand-primary/70 hover:text-brand-primary text-sm">
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 flex flex-col space-y-3">
                                <Link to="/login" className="flex items-center justify-center space-x-2 p-3 text-brand-primary font-semibold border-2 border-brand-primary/10 rounded-xl" onClick={() => setMobileMenuOpen(false)}>
                                    <User className="w-5 h-5" />
                                    <span>Login</span>
                                </Link>
                                <Link to="/signup" className="btn-primary w-full p-4 text-center" onClick={() => setMobileMenuOpen(false)}>
                                    Start Journey
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
