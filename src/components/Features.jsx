import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

export default function Features() {
    return (
        <section id="features" className="py-32 px-6 bg-primary w-full relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h2 className="font-sans font-bold text-3xl md:text-5xl text-background tracking-tight mb-4">
                        Interactive Functional Artifacts
                    </h2>
                    <p className="font-drama italic text-xl md:text-2xl text-accent max-w-2xl">
                        Mechanisms of thought designed for modern warfare.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <DiagnosticShuffler />
                    <TelemetryTypewriter />
                    <CursorProtocolScheduler />
                </div>
            </div>
        </section>
    );
}

function DiagnosticShuffler() {
    const [cards, setCards] = useState([
        { id: 1, title: 'Historical Mindsets', desc: 'Worldviews mapped perfectly.', color: 'border-accent/40' },
        { id: 2, title: 'Dialectic Reasoning', desc: 'Debate with raw intelligence.', color: 'border-white/20' },
        { id: 3, title: 'Contextual Paradigms', desc: 'Frameworks applied to you.', color: 'border-white/10' }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-background rounded-[2.5rem] p-8 border border-textDark/5 shadow-2xl overflow-hidden flex flex-col h-[420px]">
            <div className="mb-auto">
                <h3 className="font-sans font-bold text-xl text-primary mb-2">Persona Synthesis</h3>
                <p className="text-sm text-textDark/70 font-sans">
                    Interact with AI personas that think, reason, and respond through the worldview of history’s greatest minds.
                </p>
            </div>

            <div className="relative h-[200px] w-full flex justify-center items-end pb-4">
                {cards.map((card, i) => {
                    const isTop = i === 0;
                    const scale = 1 - (i * 0.08);
                    const y = isTop ? 0 : i * -24;
                    const zIndex = 10 - i;
                    const opacity = 1 - (i * 0.3);

                    return (
                        <div
                            key={card.id}
                            className={`absolute bottom-6 w-[90%] bg-surface rounded-2xl p-4 shadow-lg border ${card.color}`}
                            style={{
                                transform: `translateY(${y}px) scale(${scale})`,
                                zIndex,
                                opacity,
                                transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            <div className="font-data text-xs text-primary/40 uppercase mb-1">Index 00{card.id}</div>
                            <div className="font-sans font-bold text-primary text-sm">{card.title}</div>
                            <div className="font-sans text-xs text-textDark/60 mt-1">{card.desc}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function TelemetryTypewriter() {
    const message = "ANALYZING CAREER CONFLICT...\n> INJECTING STOIC PARADIGM...\n> RESOLVING PURPOSE DEFICIT...";
    const [displayedText, setDisplayedText] = useState("");
    const isActiveRef = useRef(true);

    useEffect(() => {
        isActiveRef.current = true;
        let i = 0;
        setDisplayedText("");

        const typeWriter = () => {
            if (!isActiveRef.current) return;
            if (i < message.length) {
                setDisplayedText(message.substring(0, i + 1));
                i++;
                setTimeout(typeWriter, 50 + Math.random() * 80); // random typing speed
            } else {
                setTimeout(() => {
                    i = 0;
                    setDisplayedText("");
                    typeWriter();
                }, 4000);
            }
        };

        // Slight delay to start
        const startDelay = setTimeout(typeWriter, 1000);

        return () => {
            isActiveRef.current = false;
            clearTimeout(startDelay);
        };
    }, []);

    return (
        <div className="bg-background rounded-[2.5rem] p-8 border border-textDark/5 shadow-2xl flex flex-col h-[420px]">
            <div className="mb-4">
                <div className="flex items-center gap-2 mb-4 text-xs font-data font-bold text-accent">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    LIVE FEED
                </div>
                <h3 className="font-sans font-bold text-xl text-primary mb-2">Modern Application</h3>
                <p className="text-sm text-textDark/70 font-sans">
                    Apply timeless ideologies to modern problems — career, discipline, relationships, purpose.
                </p>
            </div>

            <div className="mt-auto bg-primary rounded-2xl p-5 h-[160px] overflow-hidden flex text-background shadow-inner border border-textDark/20 relative">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)' }}></div>
                <p className="font-data text-xs md:text-sm leading-relaxed whitespace-pre-wrap">
                    {displayedText}
                    <span className="inline-block w-2 bg-accent ml-1 animate-pulse h-4 align-middle"></span>
                </p>
            </div>
        </div>
    );
}

function CursorProtocolScheduler() {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const [activeDay, setActiveDay] = useState(null);
    const [btnPressed, setBtnPressed] = useState(false);
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Create a master timeline that repeats
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            // Starting position off-screen right
            tl.set(cursorRef.current, { x: 200, y: 150, opacity: 0 });

            // Move in to Thursday (index 4)
            tl.to(cursorRef.current, { x: 190, y: 65, opacity: 1, duration: 1, ease: 'power2.inOut' });

            // Click interaction
            tl.to(cursorRef.current, { scale: 0.8, duration: 0.15 });
            tl.call(() => setActiveDay(4));
            tl.to(cursorRef.current, { scale: 1, duration: 0.15 });

            // Move to "Save" button
            tl.to(cursorRef.current, { x: 140, y: 140, duration: 1, delay: 0.5, ease: 'power2.inOut' });

            // Click Save
            tl.to(cursorRef.current, { scale: 0.8, duration: 0.15 });
            tl.call(() => setBtnPressed(true));
            tl.to(cursorRef.current, { scale: 1, duration: 0.15 });
            tl.call(() => setTimeout(() => setBtnPressed(false), 300));
            tl.call(() => setTimeout(() => setActiveDay(null), 800));

            // Move away
            tl.to(cursorRef.current, { x: -50, y: 200, opacity: 0, duration: 1, delay: 0.5, ease: 'power2.inOut' });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-background rounded-[2.5rem] p-8 border border-textDark/5 shadow-2xl flex flex-col h-[420px]" ref={containerRef}>
            <div className="mb-auto">
                <h3 className="font-sans font-bold text-xl text-primary mb-2">Real-Time Dialogue</h3>
                <p className="text-sm text-textDark/70 font-sans">
                    Not summaries. Not quotes. Real-time dialogue that challenges, guides, and sharpens you daily.
                </p>
            </div>

            <div className="mt-6 relative bg-surface border border-textDark/10 rounded-2xl p-5 h-[180px] shadow-sm">
                <div className="font-data text-xs text-textDark/40 mb-3">Daily Protocol</div>

                <div className="flex justify-between mb-6">
                    {days.map((day, i) => (
                        <div
                            key={i}
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-sans font-bold text-xs transition-colors duration-300 ${activeDay === i ? 'bg-accent text-primary' : 'bg-primary/5 text-textDark/50'
                                }`}
                        >
                            {day}
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-6">
                    <div
                        className={`px-6 py-2 rounded-full font-sans font-bold text-xs transition-transform duration-150 ${btnPressed ? 'scale-95 bg-primary/80' : 'bg-primary'
                            } text-background`}
                    >
                        Activate Discipline
                    </div>
                </div>

                {/* Animated Custom Cursor */}
                <div
                    ref={cursorRef}
                    className="absolute z-20 pointer-events-none w-6 h-6 text-primary drop-shadow-md origin-top-left"
                    style={{ top: 0, left: 0 }}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="1">
                        <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86h8.2c.42 0 .76-.34.76-.76v-1.12c0-.2-.08-.4-.22-.54L5.5 3.21z" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
