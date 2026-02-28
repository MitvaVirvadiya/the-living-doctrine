import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
    const containerRef = useRef(null);
    const textRefs = useRef([]);
    textRefs.current = [];

    const addToRefs = (el) => {
        if (el && !textRefs.current.includes(el)) {
            textRefs.current.push(el);
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRefs.current,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.08,
                    ease: 'power3.out',
                    delay: 0.2
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-[100dvh] bg-primary flex items-end overflow-hidden"
        >
            <div className="absolute inset-0 w-full h-full z-0">
                <img
                    src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2600&auto=format&fit=crop"
                    alt="Dark architectural background with lighting"
                    className="object-cover w-full h-full opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent"></div>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24 lg:pb-32 flex flex-col justify-end h-full">
                <div className="max-w-3xl">
                    <p
                        ref={addToRefs}
                        className="text-textDark/60 font-sans tracking-wide font-medium uppercase text-sm mb-4 text-[#C9A84C]"
                    >
                        The Living Doctrine
                    </p>
                    <h1 className="flex flex-col gap-1 leading-none text-background mb-8">
                        <span
                            ref={addToRefs}
                            className="font-sans font-bold text-4xl md:text-6xl tracking-tight text-background"
                        >
                            Discipline meets
                        </span>
                        <span
                            ref={addToRefs}
                            className="font-drama italic text-6xl md:text-[8rem] lg:text-[10rem] tracking-tight -ml-2 text-background"
                        >
                            Legacy.
                        </span>
                    </h1>
                    <p
                        ref={addToRefs}
                        className="font-sans text-background/80 md:text-lg max-w-xl leading-relaxed mb-10"
                    >
                        Train Your Thinking Daily. Interact with AI personas that think, reason, and respond through the worldview of history’s greatest minds.
                    </p>

                    <div ref={addToRefs}>
                        <button className="relative overflow-hidden group bg-accent text-primary px-8 py-4 rounded-full font-bold text-base md:text-lg hover:scale-[1.03] transition-transform duration-300 shadow-xl" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                            <span className="relative z-10 flex items-center gap-3">
                                Begin Your Dialogue
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
