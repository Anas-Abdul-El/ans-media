"use client"
import { motion } from "motion/react";
import { Home, Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-black relative overflow-hidden flex items-center justify-center">
            {/* Background texture overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>

            {/* Animated gradient background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-500/25 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 z-10">
                <div className="text-center max-w-3xl mx-auto">
                    {/* 404 Number */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative mb-8"
                    >
                        <div className="text-[200px] md:text-[300px] font-bold leading-none bg-gradient-to-br from-violet-400 via-violet-600 to-violet-800 bg-clip-text text-transparent">
                            404
                        </div>

                        {/* Floating glass accent */}
                        <motion.div
                            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-10 right-1/4 w-20 h-20 backdrop-blur-xl bg-white/5 border border-violet-500/30 rounded-2xl shadow-xl"
                        />
                        <motion.div
                            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-10 left-1/4 w-16 h-16 backdrop-blur-xl bg-white/5 border border-violet-500/30 rounded-xl shadow-xl"
                        />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-3xl p-12 shadow-2xl shadow-black/50"
                    >
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-600/30 to-violet-800/30 flex items-center justify-center backdrop-blur-sm border border-violet-500/30 shadow-lg shadow-violet-500/20">
                            <Search className="w-10 h-10 text-violet-300" />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Page Not Found
                        </h1>

                        <p className="text-xl text-white/70 mb-8 leading-relaxed">
                            Oops! The page you're looking for seems to have wandered off into the digital void. Let's get you back on track.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/">
                                <button className="group backdrop-blur-md bg-violet-600 hover:bg-violet-700 border border-violet-500/50 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-105 w-full sm:w-auto">
                                    <Home className="w-5 h-5" />
                                    Back to Home
                                </button>
                            </Link>

                            <button
                                onClick={() => window.history.back()}
                                className="backdrop-blur-md bg-white/5 hover:bg-white/10 border border-violet-500/30 text-white px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Go Back
                            </button>
                        </div>
                    </motion.div>

                    {/* Helpful Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-8 text-white/60"
                    >
                        <p className="mb-4">You might want to check out:</p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/" className="hover:text-violet-400 transition-colors">Home</Link>
                            <span className="text-white/30">•</span>
                            <a href="#services" className="hover:text-violet-400 transition-colors">Services</a>
                            <span className="text-white/30">•</span>
                            <a href="#contact" className="hover:text-violet-400 transition-colors">Contact</a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
