import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Youtube, Linkedin, Twitter, Facebook } from 'lucide-react';
import Button from '../common/Button';

const ContactHomeSection = () => {
    return (
        <section className="py-16 bg-gray-50/50">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8 text-center lg:text-left"
                    >
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800">We are here to help you</h2>
                            <p className="text-gray-500 max-w-md mx-auto lg:mx-0">
                                Call us or write your queries, we will get back to you as soon as possible.
                            </p>
                        </div>

                        <div className="space-y-6 text-sm">
                            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                                <p className="text-gray-600 max-w-sm">
                                    <span className="font-bold text-gray-800">Address:</span> A-33, North Park Villa, Beside Belvedere Golf Club, Shantigram Township, Near Vaishnodevi Circle, Ahmedabad - 382421
                                </p>
                            </div>

                            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                                <Phone className="w-5 h-5 text-red-500 shrink-0" />
                                <p className="text-gray-600">
                                    <span className="font-bold text-gray-800">Phone:</span> 9327002340
                                </p>
                            </div>

                            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                                <Mail className="w-5 h-5 text-red-500 shrink-0" />
                                <p className="text-gray-600">
                                    <span className="font-bold text-gray-800">Email:</span> nitin@finfreedom33.com
                                </p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex justify-center lg:justify-start space-x-4 pt-4">
                            {[
                                { icon: <Youtube className="w-5 h-5" />, color: 'bg-red-500' },
                                { icon: <Linkedin className="w-5 h-5" />, color: 'bg-blue-700' },
                                { icon: <Twitter className="w-5 h-5" />, color: 'bg-sky-500' },
                                { icon: <Facebook className="w-5 h-5" />, color: 'bg-blue-600' }
                            ].map((social, i) => (
                                <a
                                    key={i} href="#"
                                    className={`w-10 h-10 rounded-full ${social.color} text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100"
                    >
                        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Contact us</h3>
                        <form className="space-y-6">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-red-500 outline-none transition-colors text-sm font-medium"
                                />
                            </div>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-red-500 outline-none transition-colors text-sm font-medium"
                                />
                            </div>
                            <div className="relative">
                                <input
                                    type="tel"
                                    placeholder="Your mobile"
                                    className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-red-500 outline-none transition-colors text-sm font-medium"
                                />
                            </div>
                            <div className="relative">
                                <textarea
                                    placeholder="Your query"
                                    rows="1"
                                    className="w-full bg-transparent border-b-2 border-gray-100 py-3 focus:border-red-500 outline-none transition-colors text-sm font-medium resize-none"
                                ></textarea>
                            </div>
                            <div className="pt-4 flex justify-center">
                                <Button className="w-full md:w-auto bg-red-500 hover:bg-red-600 px-12 py-4 rounded-xl text-lg font-bold border-none shadow-lg">
                                    Send
                                </Button>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ContactHomeSection;
