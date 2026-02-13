"use client"
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-125h-125 bg-violet-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-1/4 right-0 w-150 h-150 bg-violet-500/25 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                <div className="absolute bottom-0 left-1/3 w-100 h-100 bg-violet-700/15 rounded-full blur-[120px] animate-pulse delay-500"></div>
            </div>

            <div className="container mx-auto px-6 z-10">
                <div className="text-center">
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
                        className="text-2xl md:text-3xl text-white/80 mb-12 max-w-3xl mx-auto"
                    >
                        We craft exceptional digital experiences that transform your vision into stunning, high-performance websites
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <button className="group backdrop-blur-md bg-violet-600 hover:bg-violet-700 border border-violet-500/50 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-105">
                            Get Started
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="backdrop-blur-md bg-white/5 hover:bg-white/10 border border-violet-500/30 text-white px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105">
                            View Our Work
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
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