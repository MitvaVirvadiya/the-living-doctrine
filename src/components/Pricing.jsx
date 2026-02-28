import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.pricing-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 70%',
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" ref={containerRef} className="py-32 px-6 bg-background relative z-10 w-full overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <div className="text-center mb-20 max-w-3xl">
                    <h2 className="font-sans font-bold text-4xl md:text-6xl text-primary tracking-tight mb-6">
                        Commit to the Regimen
                    </h2>
                    <p className="font-sans text-lg text-textDark/80">
                        Unrestricted access to the greatest minds in history.
                        Choose the depth of your dialogue.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl items-center">

                    <div className="pricing-card bg-surface rounded-[2rem] p-10 border border-textDark/10 shadow-xl flex flex-col h-[500px]">
                        <h3 className="font-sans font-bold tracking-tighter text-2xl text-primary mb-2">Initiate</h3>
                        <div className="font-sans text-sm text-textDark/60 mb-6">Foundational dialectic.</div>
                        <div className="text-5xl font-drama text-primary mb-8 font-bold flex items-end">
                            $29<span className="text-sm font-sans font-medium text-textDark/50 mb-2 ml-1">/mo</span>
                        </div>

                        <ul className="space-y-4 font-sans text-sm text-textDark flex-1">
                            <li className="flex gap-3 items-center"><CheckIcon /> 3 Core Personas</li>
                            <li className="flex gap-3 items-center"><CheckIcon /> Basic Daily Protocols</li>
                            <li className="flex gap-3 items-center text-textDark/40"><CrossIcon /> Archival Search</li>
                        </ul>

                        <button className="w-full py-4 rounded-full border border-primary text-primary font-sans font-bold hover:bg-primary/5 transition-colors mt-8 hover:scale-[1.02] transform duration-300">
                            Start Initiate
                        </button>
                    </div>

                    <div className="pricing-card bg-primary text-background rounded-[2rem] p-12 shadow-2xl flex flex-col h-[540px] md:-mt-8 relative overflow-hidden border border-accent/20 ring ring-accent/10 ring-offset-4 ring-offset-background">
                        {/* Background Accent Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

                        <div className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-bold rounded-full font-sans tracking-wide mb-4 w-max border border-accent/20">
                            RECOMMENDED
                        </div>

                        <h3 className="font-sans font-bold tracking-tighter text-3xl mb-2">Discipline</h3>
                        <div className="font-sans text-sm text-background/60 mb-6 relative z-10">Total philosophical immersion.</div>
                        <div className="text-6xl font-drama text-accent mb-8 font-bold flex items-end relative z-10">
                            $79<span className="text-sm font-sans font-medium text-background/50 mb-2 ml-1">/mo</span>
                        </div>

                        <ul className="space-y-4 font-sans text-sm text-background flex-1 relative z-10">
                            <li className="flex gap-3 items-center"><CheckIconAccent /> All 50+ Modern & Classic Personas</li>
                            <li className="flex gap-3 items-center"><CheckIconAccent /> Unlimited Real-time Dialogue</li>
                            <li className="flex gap-3 items-center"><CheckIconAccent /> Advanced Telemetry & Tracking</li>
                            <li className="flex gap-3 items-center"><CheckIconAccent /> Custom Cognitive Frameworks</li>
                        </ul>

                        <button className="relative overflow-hidden group bg-accent text-primary w-full py-4 rounded-full font-bold text-base mt-8 hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_20px_#C9A84C_inset]" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                            <span className="relative z-10">Unlock Discipline</span>
                            <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                        </button>
                    </div>

                    <div className="pricing-card bg-surface rounded-[2rem] p-10 border border-textDark/10 shadow-xl flex flex-col h-[500px]">
                        <h3 className="font-sans font-bold tracking-tighter text-2xl text-primary mb-2">Legacy</h3>
                        <div className="font-sans text-sm text-textDark/60 mb-6">For executive synthesis.</div>
                        <div className="text-5xl font-drama text-primary mb-8 font-bold flex items-end">
                            $199<span className="text-sm font-sans font-medium text-textDark/50 mb-2 ml-1">/mo</span>
                        </div>

                        <ul className="space-y-4 font-sans text-sm text-textDark flex-1">
                            <li className="flex gap-3 items-center"><CheckIcon /> Everything in Discipline</li>
                            <li className="flex gap-3 items-center"><CheckIcon /> 1-on-1 Strategy Calibration</li>
                            <li className="flex gap-3 items-center"><CheckIcon /> Custom Data Model Access</li>
                        </ul>

                        <button className="w-full py-4 rounded-full border border-primary text-primary font-sans font-bold hover:bg-primary/5 transition-colors mt-8 hover:scale-[1.02] transform duration-300">
                            Secure Legacy
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}

function CheckIcon() {
    return (
        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
    );
}

function CheckIconAccent() {
    return (
        <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
    );
}

function CrossIcon() {
    return (
        <svg className="w-5 h-5 text-textDark/20 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}
