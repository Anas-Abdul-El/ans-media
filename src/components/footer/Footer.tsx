"use client"

import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-12 px-6 relative">
            <div className="container mx-auto">
                <div className="backdrop-blur-md bg-white/5 border-t border-violet-500/20 p-12 pb-6  rounded-t-3xl">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        {/* Brand */}
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">ANS Media</h3>
                            <p className="text-white/60">
                                Building exceptional digital experiences for the modern web.
                            </p>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Services</h4>
                            <ul className="space-y-2 text-white/60">
                                <li className="hover:text-white transition-colors cursor-pointer">Web Development</li>
                                <li className="hover:text-white transition-colors cursor-pointer">UI/UX Design</li>
                                <li className="hover:text-white transition-colors cursor-pointer">E-commerce</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Consulting</li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-white/60">
                                <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Portfolio</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                            </ul>
                        </div>

                        {/* Social */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 hover:bg-violet-600 border border-violet-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                                    <Facebook className="w-5 h-5 text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 hover:bg-violet-600 border border-violet-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                                    <Twitter className="w-5 h-5 text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 hover:bg-violet-600 border border-violet-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                                    <Instagram className="w-5 h-5 text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 hover:bg-violet-600 border border-violet-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                                    <Linkedin className="w-5 h-5 text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 hover:bg-violet-600 border border-violet-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                                    <Github className="w-5 h-5 text-white" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-violet-500/20 pt-8 text-center text-white/60">
                        <p>&copy; 2026 ANS Media. All rights reserved.</p>
                        <p>Note: there is no one of this links work cause this webiste only for markiting stuff, its not a real website</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}