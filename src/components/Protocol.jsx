import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    const addToRefs = (el) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = cardsRef.current;
            if (cards.length === 0) return;

            cards.forEach((card, index) => {
                // We pin each card 
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    pin: true,
                    pinSpacing: false,
                    end: `+=${window.innerHeight * (cards.length - index)}`,
                });

                // The card scales down and fades when the NEXT card covers it
                if (index < cards.length - 1) {
                    const nextCard = cards[index + 1];
                    gsap.to(card, {
                        scale: 0.9,
                        opacity: 0.5,
                        filter: 'blur(20px)',
                        ease: 'none',
                        scrollTrigger: {
                            trigger: nextCard,
                            start: "top bottom",
                            end: "top top",
                            scrub: true,
                        }
                    });
                }
            });

            // Waveform animation for Card 3
            gsap.to('.waveform-path', {
                strokeDashoffset: -1000,
                repeat: -1,
                ease: 'none',
                duration: 3,
            });

            // Laser scan
            gsap.to('.laser-line', {
                y: '100%',
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                duration: 2,
            });

            // Rotating motif
            gsap.to('.rotating-motif', {
                rotation: 360,
                repeat: -1,
                ease: 'none',
                duration: 20
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const steps = [
        {
            num: "01",
            title: "Select Your Mind",
            desc: "Assign a persona from the archive. From Marcus Aurelius to Sun Tzu, load their operational parameters into your workspace.",
            Visual: RotatingMotif
        },
        {
            num: "02",
            title: "Input Conflict",
            desc: "Present your immediate friction point. The system maps your input against the persona's decision matrix.",
            Visual: ScanningLaser
        },
        {
            num: "03",
            title: "Receive Resolution",
            desc: "Instantaneous, unvarnished dialectic. Extract the core truth and deploy it into your reality immediately.",
            Visual: PulsingWaveform
        }
    ];

    return (
        <div ref={containerRef} className="bg-primary pb-32">
            {steps.map((step, i) => (
                <div
                    key={i}
                    ref={addToRefs}
                    className="h-[100dvh] w-full flex items-center justify-center p-6 bg-primary"
                    style={{ zIndex: i }}
                >
                    <div className="w-full max-w-6xl aspect-[4/3] md:aspect-[21/9] bg-background text-primary rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden border border-textDark/10">

                        <div className="md:w-1/2 flex flex-col justify-center h-full z-10">
                            <div className="font-data text-accent font-bold text-xl md:text-2xl mb-6 flex items-center gap-4">
                                <span className="w-10 h-1 bg-accent"></span>
                                PHASE {step.num}
                            </div>
                            <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-7xl tracking-tighter mb-6">
                                {step.title}
                            </h2>
                            <p className="font-sans text-lg md:text-xl text-textDark/70 max-w-md leading-relaxed">
                                {step.desc}
                            </p>
                        </div>

                        <div className="md:w-1/2 w-full h-full min-h-[300px] flex items-center justify-center relative mt-10 md:mt-0 z-10">
                            <step.Visual />
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

function RotatingMotif() {
    return (
        <div className="relative w-64 h-64 flex items-center justify-center text-primary/10 rotating-motif origin-center">
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full absolute">
                <circle cx="50" cy="50" r="40" strokeDasharray="4 8" />
                <circle cx="50" cy="50" r="30" />
                <circle cx="50" cy="50" r="20" strokeDasharray="2 4" />
            </svg>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full absolute rotate-45">
                <rect x="25" y="25" width="50" height="50" />
            </svg>
        </div>
    );
}

function ScanningLaser() {
    const dots = Array.from({ length: 64 });
    return (
        <div className="relative w-64 h-64 border border-textDark/10 flex flex-wrap content-start p-2 gap-2 overflow-hidden bg-surface">
            {dots.map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-sm bg-primary/10"></div>
            ))}
            {/* Laser line overlay */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-accent laser-line shadow-[0_0_10px_#C9A84C] z-10"></div>
        </div>
    );
}

function PulsingWaveform() {
    return (
        <div className="relative w-full h-40 flex items-center flex-col justify-center">
            <svg viewBox="0 0 400 100" className="w-full h-full">
                <path
                    className="waveform-path"
                    d="M0,50 L100,50 L120,20 L140,80 L160,10 L180,90 L200,50 L400,50 M400,50 L500,50 L520,20 L540,80 L560,10 L580,90 L600,50 L800,50"
                    fill="none"
                    stroke="#C9A84C"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeDasharray="400"
                    strokeDashoffset="0"
                />
                {/* Faded background path */}
                <path
                    d="M0,50 L100,50 L120,20 L140,80 L160,10 L180,90 L200,50 L400,50"
                    fill="none"
                    stroke="#0D0D12"
                    opacity="0.1"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
