import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);
    const textContainer = useRef(null);

    useEffect(() => {
        // Parallax effect for the background image
        const bgImage = containerRef.current.querySelector('.parallax-bg');

        gsap.to(bgImage, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            }
        });

        // Reveal animation
        const words = textContainer.current.querySelectorAll('.word');
        gsap.fromTo(words,
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                stagger: 0.05,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: textContainer.current,
                    start: 'top 80%',
                }
            }
        );
    }, []);

    const firstLine = "Most AI focuses on: polite convenience and diluted summaries.".split(" ");
    const secondLine = "We focus on: cognitive".split(" ");

    return (
        <section
            ref={containerRef}
            id="philosophy"
            className="relative w-full py-40 bg-primary flex items-center justify-center overflow-hidden"
        >
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=2600&auto=format&fit=crop&q=80"
                    alt="Dark stone texture"
                    className="parallax-bg object-cover w-full h-[130%] -top-[15%] opacity-30 select-none grayscale"
                />
                <div className="absolute inset-0 bg-primary/70 mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center" ref={textContainer}>
                <h2 className="sr-only">Our Philosophy</h2>

                <div className="mb-12 max-w-2xl mx-auto flex flex-wrap justify-center font-sans text-xl md:text-2xl text-textDark/60 leading-relaxed font-medium">
                    {firstLine.map((word, i) => (
                        <span key={i} className="word inline-block mr-1 lg:mr-2">
                            {word}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center font-drama italic text-5xl md:text-7xl lg:text-[6rem] leading-tight text-background tracking-tight">
                    {secondLine.map((word, i) => (
                        <span key={i} className="word inline-block mr-3 lg:mr-5">
                            {word}
                        </span>
                    ))}
                    <span className="word inline-block text-accent font-bold px-2 relative">
                        sharpening.
                        <div className="absolute bottom-4 left-0 w-full h-1 bg-accent opacity-50 block"></div>
                    </span>
                </div>
            </div>
        </section>
    );
}
