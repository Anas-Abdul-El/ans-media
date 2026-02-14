"use client"
import { motion } from "motion/react";
import { Check } from "lucide-react";
import Image from 'next/image';

const features = [
    "Responsive & Mobile-First Design",
    "SEO Optimized Architecture",
    "Lightning Fast Performance",
    "Modern Tech Stack",
    "Scalable Solutions",
    "24/7 Support & Maintenance",
];

function Features() {
    return (
        <section className="py-24 px-6 relative">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image side with glass effect */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden backdrop-blur-xl border border-violet-500/20 shadow-2xl shadow-black/50">
                            <Image
                                src="https://images.unsplash.com/photo-1768796371784-3ad0bf2723a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDk0ODc1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                alt="Modern workspace"
                                className="w-full h-auto"
                                width={400}
                                height={400}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>
                        </div>
                        {/* Floating glass card */}
                        <div className="absolute -bottom-6 -right-6 backdrop-blur-xl bg-violet-950/80 border border-violet-500/30 rounded-2xl p-6 shadow-2xl shadow-violet-500/20">
                            <div className="text-4xl font-bold text-white mb-1">200+</div>
                            <div className="text-violet-300">Projects Delivered</div>
                        </div>
                    </motion.div>

                    {/* Content side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl font-bold text-white mb-6">
                            Why Choose ANS Media?
                        </h2>
                        <p className="text-xl text-white/70 mb-8 leading-relaxed">
                            We combine creativity, technical expertise, and industry best practices to deliver websites that don't just look amazing—they perform exceptionally.
                        </p>

                        <div className="space-y-4">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-center gap-4 backdrop-blur-md bg-white/5 border border-violet-500/20 rounded-xl p-4 hover:bg-white/10 hover:border-violet-500/40 transition-all duration-300"
                                >
                                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-violet-500/30 to-violet-700/30 flex items-center justify-center border border-violet-400/40">
                                        <Check className="w-5 h-5 text-violet-400" />
                                    </div>
                                    <span className="text-white text-lg">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Features