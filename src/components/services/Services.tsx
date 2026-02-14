"use client";
import { Code, Palette, Rocket, Zap } from "lucide-react";
import { GlassCard } from "../global/GlassCard";


const services = [
    {
        id: 1,
        icon: Code,
        title: "Web Development",
        description: "Custom websites built with cutting-edge technologies for optimal performance and scalability.",
    },
    {
        id: 2,
        icon: Palette,
        title: "UI/UX Design",
        description: "Beautiful, intuitive interfaces that captivate users and enhance their experience.",
    },
    {
        id: 3,
        icon: Rocket,
        title: "Product Launch",
        description: "From concept to deployment, we guide your project to a successful market entry.",
    },
    {
        id: 4,
        icon: Zap,
        title: "Performance Optimization",
        description: "Lightning-fast load times and seamless interactions that keep users engaged.",
    },
];

function Services() {
    return (
        <section className="min-h-screen w-screen text-white p-7">
            <div className="w-8/10 mx-auto text-center mt-30">
                <h1 className=" capitalize font-bold text-5xl">what we do</h1>
                <p className="text-gray-400 mt-3 text-xl">We provide comprehensive web solutions tailored to your business needs</p>
            </div>

            <div className="mt-20 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {
                    services.map(ele => (

                        <GlassCard key={ele.id} >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-violet-600/30 to-violet-800/30 flex items-center justify-center mb-6 backdrop-blur-sm border border-violet-500/30 shadow-lg shadow-violet-500/20">
                                    <ele.icon className="w-8 h-8 text-violet-300" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {ele.title}
                                </h3>
                                <p className="text-white/70 leading-relaxed">
                                    {ele.description}
                                </p>
                            </div>
                        </GlassCard>

                    ))
                }
            </div>
        </section>
    )
}

export default Services