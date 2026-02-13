import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function GlassCard({ children, className = "", delay = 0 }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            className={`backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-2xl p-8 shadow-2xl shadow-black/50 hover:bg-white/10 hover:border-violet-500/30 transition-all duration-300 ${className}`}
        >
            {children}
        </motion.div>
    );
}