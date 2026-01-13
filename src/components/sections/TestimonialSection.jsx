import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Button from '../common/Button';

const TestimonialSection = () => {
    return (
        <section className="py-16 relative overflow-hidden">
            {/* Background Image/Overlay */}
            <div className="absolute inset-0 bg-[#004a80] -z-10" />
            <div
                className="absolute inset-0 opacity-10 bg-cover bg-center -z-10 grayscale"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2084")' }}
            />

            <div className="max-w-4xl mx-auto px-4 text-center text-white space-y-12">
                <div className="space-y-4">
                    <h2 className="text-4xl font-display font-bold">What they say about us</h2>
                    <div className="max-w-2xl mx-auto space-y-2">
                        <p className="text-sm text-white/60">Write us a review, your comment is a key of our success.</p>
                        <p className="text-sm text-white/60 font-medium">We help interesting companies create and improve industry products and services.</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative py-12 px-8"
                >
                    <Quote className="absolute top-0 left-0 w-12 h-12 text-white/20 rotate-180" />
                    <p className="text-xl md:text-2xl italic font-medium leading-relaxed mb-8">
                        Very professional and reliable from beginning to end. This company is clearly out to make a difference to the level of service offered to customers. Great value for money. I Love it!! Very good services. I am impressed.
                    </p>
                    <Quote className="absolute bottom-0 right-0 w-12 h-12 text-white/20" />

                    <div className="pt-8 border-t border-white/10 w-32 mx-auto">
                        <h4 className="text-xl font-bold">Anand Shetti</h4>
                        <p className="text-sm text-white/60 uppercase tracking-widest font-bold">CEO</p>
                    </div>
                </motion.div>

                <div className="pt-8">
                    <Button className="bg-red-500 hover:bg-red-600 px-8 py-3 text-sm border-none uppercase tracking-widest font-bold">
                        Give your feedback
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;
