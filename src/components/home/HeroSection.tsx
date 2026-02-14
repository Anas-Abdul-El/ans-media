"use client"
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-125 h-125 bg-violet-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-1/4 right-0 w-150 h-150 bg-violet-500/25 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                <div className="absolute bottom-0 left-1/3 w-100 h-100 bg-violet-700/15 rounded-full blur-[120px] animate-pulse delay-500"></div>
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 -z-10 opacity-20">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }}></div>
            </div>

            <div className="container mx-auto px-6 z-10">
                <div className="text-center max-w-5xl mx-auto mb-0 mt-10 lg:mt-0 sm:mb-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 backdrop-blur-md bg-white/5 border border-violet-500/30 rounded-full px-6 py-3 mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-violet-400" />
                        <span className="text-sm text-white/90">Building the future of web</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-7xl md:text-8xl font-bold mb-6 text-white"
                    >
                        ANS Media
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-2xl md:text-3xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed"
                    >
                        We craft exceptional digital experiences that transform your vision into stunning, high-performance websites
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                    >
                        <button className="group backdrop-blur-md bg-violet-600 hover:bg-violet-700 border border-violet-500/50 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-105">
                            Get Started
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="backdrop-blur-md bg-white/5 hover:bg-white/10 border border-violet-500/30 text-white px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105">
                            View Our Work
                        </button>
                    </motion.div>

                    {/* Floating feature cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
                    >
                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-2xl p-6 shadow-xl cursor-pointer"
                        >
                            <div className="text-4xl font-bold text-violet-400 mb-2">200+</div>
                            <div className="text-white/70">Projects Delivered</div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-2xl p-6 shadow-xl cursor-pointer"
                        >
                            <div className="text-4xl font-bold text-violet-400 mb-2">150+</div>
                            <div className="text-white/70">Happy Clients</div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-2xl p-6 shadow-xl cursor-pointer"
                        >
                            <div className="text-4xl font-bold text-violet-400 mb-2">99%</div>
                            <div className="text-white/70">Satisfaction Rate</div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-6 h-10 border-2 border-violet-500/40 rounded-full flex justify-center p-2"
                >
                    <div className="w-1 h-2 bg-violet-400/80 rounded-full"></div>
                </motion.div>
            </motion.div>
        </section>
    );
}