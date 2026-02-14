"use client"
import { motion } from "motion/react";
import { GlassCard } from "../global/GlassCard";

const stats = [
    { value: "200+", label: "Projects Completed" },
    { value: "150+", label: "Happy Clients" },
    { value: "99%", label: "Client Satisfaction" },
    { value: "5+", label: "Years Experience" },
];

export function Stats() {
    return (
        <section className="py-24 px-6 relative">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-1/4 w-100 h-100 bg-violet-600/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-0 left-1/4 w-100 h-100 bg-violet-800/15 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <GlassCard className="text-center hover:scale-105">
                                <div className="text-5xl font-bold text-white mb-3 bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                                    {stat.value}
                                </div>
                                <div className="text-white/70 text-lg">{stat.label}</div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}