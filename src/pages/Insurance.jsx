import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Button from '../components/common/Button';

const Insurance = () => {
    const categories = [
        {
            title: 'Life Insurance',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
            link: '#'
        },
        {
            title: 'General Insurance',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000',
            link: '#'
        },
        {
            title: 'Health Insurance',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
            link: '#'
        }
    ];

    return (
        <div className="pb-12 bg-white">
            {/* Header */}
            <section className="relative py-12 bg-brand-primary overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap items-center justify-center gap-3 text-white/40 text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] mb-4"
                    >
                        <Link to="/" className="hover:text-brand-secondary transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3 md:w-4 md:h-4 opacity-50" />
                        <span className="text-brand-secondary underline underline-offset-8 decoration-2">Insurance</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold text-white capitalize"
                    >
                        Protecting Your World
                    </motion.h1>
                </div>
            </section>

            {/* Intro Content */}
            <section className="py-24 max-w-5xl mx-auto px-4 md:px-8 text-center space-y-12">
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary/80">
                        Insuring the future of your loved ones
                    </h2>
                    <p className="text-brand-primary/60 leading-relaxed text-lg max-w-4xl mx-auto">
                        Insurance is a means of protection from financial loss. It is a form of risk management primarily used to hedge against the risk of a contingent, uncertain loss. The amount of money to be charged for a certain amount of insurance coverage is called the premium.
                    </p>
                </div>

                {/* Category Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/5] md:aspect-auto md:h-[500px] cursor-pointer"
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{cat.title}</h3>
                                <div className="h-1 w-12 bg-brand-secondary rounded-full group-hover:w-24 transition-all duration-300" />
                            </div>
                            <Link to={cat.link} className="absolute inset-0 z-10" />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Insurance;
