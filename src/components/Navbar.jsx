import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // the hero is 100dvh, let's say transition happens past 100px
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
            <nav
                ref={navRef}
                className={`pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-full max-w-4xl border ${isScrolled
                        ? 'bg-background/80 backdrop-blur-xl border-textDark/10 text-primary shadow-lg'
                        : 'bg-transparent border-transparent text-background'
                    }`}
            >
                <div className="font-sans font-bold tracking-tight text-lg">
                    The Living Doctrine
                </div>

                <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm">
                    <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform">Philosophy</a>
                    <a href="#features" className="hover:-translate-y-[1px] transition-transform">Protocol</a>
                    <a href="#pricing" className="hover:-translate-y-[1px] transition-transform">Access</a>
                </div>

                <button className="relative overflow-hidden group bg-accent text-primary px-5 py-2 rounded-full font-medium text-sm hover:scale-[1.03] transition-transform duration-300" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                    <span className="relative z-10 flex items-center gap-2">
                        Begin Dialogue
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>
            </nav>
        </div>
    );
}
