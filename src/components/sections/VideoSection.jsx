import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSection = () => {
    const [activeVideoId, setActiveVideoId] = useState('1L75VIKA09A');

    const videoData = {
        '1L75VIKA09A': {
            title: 'Building Wealth, One Family at a Time',
            subtitle: 'The FinFreedom33 Story | Ft. Nitin Patel',
            desc: 'Learn about the vision and mission behind FinFreedom33 and how we help families build a lasting legacy.'
        },
        '5E_LZoAGmwM': {
            title: 'What is an ELSS ...?',
            desc: 'Looking to save taxes while growing your wealth?'
        },
        'sG_dvEOnYOQ': {
            title: 'Investing better than savings',
            desc: 'Ever wondered why investing is better than saving?'
        },
        'D49402O_O8I': { // Example ID for "What is Mutual Fund?" if not provided, or I can use another
            title: 'What is Mutual Fund?',
            desc: 'Are you wondering what a Mutual Fund is and how it works?'
        }
    };

    const sidebarVideos = [
        {
            id: '5E_LZoAGmwM',
            title: 'What is an ELSS ...?',
            desc: 'Looking to save taxes while growing your wealth?',
        },
        {
            id: 'sG_dvEOnYOQ',
            title: 'Investing better than savings',
            desc: 'Ever wondered why investing is better than saving?',
        },
        {
            id: '1L75VIKA09A', // Putting the main one here too so it can be re-selected
            title: 'The FinFreedom Story',
            desc: 'The mission and vision of FinFreedom33.',
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 min-h-[500px]">

                    {/* Main Selected Video Player */}
                    <div className="lg:col-span-8 relative bg-black aspect-video lg:aspect-auto">
                        <iframe
                            src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=0&rel=0`}
                            title="FinFreedom Video Player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>

                    {/* Sidebar Videos */}
                    <div className="lg:col-span-4 bg-brand-primary p-6 space-y-6 overflow-y-auto max-h-[600px]">
                        <h3 className="text-white font-bold text-lg mb-4 border-b border-white/10 pb-2">More Videos</h3>
                        {sidebarVideos.map((video, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ x: 5 }}
                                onClick={() => setActiveVideoId(video.id)}
                                className={`flex items-center space-x-4 group cursor-pointer p-2 rounded-xl transition-colors ${activeVideoId === video.id ? 'bg-white/10' : 'hover:bg-white/5'}`}
                            >
                                <div className="relative w-28 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                                        alt={video.title}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-8 h-8 bg-red-500/80 rounded-full flex items-center justify-center text-white transform scale-90 group-hover:scale-100 transition-transform">
                                            <Play className="w-4 h-4 fill-current" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-white font-bold text-xs group-hover:text-brand-secondary transition-colors line-clamp-2">{video.title}</h4>
                                    <p className="text-white/40 text-[10px] leading-tight line-clamp-2">{video.desc}</p>
                                </div>
                            </motion.div>
                        ))}

                        <div className="pt-6 mt-4 border-t border-white/10">
                            <a
                                href="https://www.youtube.com/@FinFreedom33"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full py-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white border border-white/20 rounded-xl hover:bg-white/5 transition-colors"
                            >
                                Visit YouTube Channel
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default VideoSection;
