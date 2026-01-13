import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Contact = () => {
    return (
        <div className="w-full">
            {/* 1. Hero Section */}
            <section className="bg-[#3d8cc7] text-white py-16 text-center relative overflow-hidden">
                {/* Background Pattern (Optional subtle detail) */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-2xl md:text-3xl font-bold mb-4 font-display">
                        Reach us out any time and we'll happily answer to your questions
                    </h1>
                    <p className="text-sm md:text-base opacity-90 mb-2">
                        We're Passionate about our clients. We're always happy to find the solution for your needs.
                    </p>
                    <p className="text-xs opacity-70"><Link to="/" className="hover:text-gray-200 transition-colors">Home</Link> / Contact</p>
                </div>
            </section>

            {/* 2. Address & Map Section */}
            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                    {/* Left: Address Info */}
                    <div className="space-y-8 pl-4 md:pl-12 pt-8">
                        {/* Address */}
                        <div className="flex items-start space-x-4">
                            <MapPin className="w-6 h-6 text-[#3d8cc7] mt-1 shrink-0" />
                            <p className="text-gray-700 text-sm leading-relaxed max-w-sm">
                                A-33, North Park Villa, Beside Belvedere Golf Club,<br />
                                Shantigram Township, Near Vaishnodevi Circle, Ahmedabad - 382421
                            </p>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center space-x-4">
                            <Phone className="w-6 h-6 text-[#3d8cc7] shrink-0" />
                            <p className="text-gray-700 text-sm font-semibold">9327002340</p>
                        </div>

                        {/* Email */}
                        <div className="flex items-center space-x-4">
                            <Mail className="w-6 h-6 text-[#3d8cc7] shrink-0" />
                            <a href="mailto:nitin@finfreedom33.com" className="text-gray-700 text-sm hover:text-[#3d8cc7]">
                                nitin@finfreedom33.com
                            </a>
                        </div>
                    </div>

                    {/* Right: Map */}
                    <div className="w-full h-80 bg-gray-100 rounded-lg overflow-hidden shadow-sm relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14676.666993139886!2d72.5278!3d23.1378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e832f411b415b%3A0xc3543d8a8767e3a8!2sShantigram%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* 3. Interaction Section (Blue Background) */}
            <section className="bg-[#3d8cc7] py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1: Get a call back */}
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                        <h3 className="text-[#3d8cc7] text-xl font-bold mb-6 text-center">Get a call back</h3>

                        <div className="flex mb-4">
                            <input
                                type="text"
                                placeholder="Drop your Number"
                                className="flex-1 border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]"
                            />
                            <button className="bg-[#3d8cc7] text-white px-4 py-2 text-sm font-bold hover:bg-[#2c6aa8] transition-colors">
                                Go
                            </button>
                        </div>

                        <div className="text-center font-bold text-gray-400 text-sm mb-4">OR</div>

                        <div className="flex">
                            <input
                                type="text"
                                placeholder="Drop your Email"
                                className="flex-1 border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]"
                            />
                            <button className="bg-[#3d8cc7] text-white px-4 py-2 text-sm font-bold hover:bg-[#2c6aa8] transition-colors">
                                Go
                            </button>
                        </div>
                    </div>

                    {/* Card 2: Post your query */}
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                        <h3 className="text-[#3d8cc7] text-xl font-bold mb-6 text-center">Post your query</h3>
                        <form className="space-y-3">
                            <input type="text" placeholder="Name" className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]" />
                            <input type="email" placeholder="E-mail" className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]" />
                            <input type="tel" placeholder="Mobile" className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]" />
                            <input type="text" placeholder="Location" className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7]" />
                            <textarea placeholder="Your Message" rows="3" className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#3d8cc7] resize-none"></textarea>
                            <button type="button" className="w-full bg-[#3d8cc7] text-white py-2 font-bold hover:bg-[#2c6aa8] transition-colors mt-2">
                                Post
                            </button>
                        </form>
                    </div>

                    {/* Card 3: Facebook */}
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
                        <div className="flex-1 relative">
                            {/* Placeholder for facebook widget */}
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-1">Facebook</h3>
                                    <p className="text-sm opacity-90">Like our page</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 text-center">
                            <p className="text-xs text-gray-500">Facebook Widget Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
