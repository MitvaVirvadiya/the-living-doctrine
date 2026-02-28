import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-primary pt-24 pb-8 px-6 mt-[-4rem] rounded-t-[4rem] relative z-20 text-background">
            <div className="max-w-7xl mx-auto flex flex-col justify-between h-full">

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">

                    {/* Brand Col */}
                    <div className="lg:col-span-2">
                        <h4 className="font-sans font-bold text-2xl tracking-tight mb-4 text-background">The Living Doctrine</h4>
                        <p className="font-sans text-background/60 max-w-sm leading-relaxed mb-8">
                            Apply timeless ideologies to modern problems.
                            Real-time dialogue that challenges, guides, and sharpens you daily.
                        </p>

                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse outline outline-2 outline-offset-1 outline-emerald-500/30"></span>
                            <span className="font-data text-[10px] text-background/80 tracking-widest uppercase mt-[1px]">SYSTEM OPERATIONAL</span>
                        </div>
                    </div>

                    {/* Nav Col 1 */}
                    <div className="flex flex-col gap-4">
                        <h5 className="font-data text-xs text-accent tracking-widest font-bold mb-2">INDEX</h5>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-accent transition-colors">Manifesto</a>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-accent transition-colors">Archive</a>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-accent transition-colors">Frameworks</a>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-accent transition-colors">Log In</a>
                    </div>

                    {/* Nav Col 2 */}
                    <div className="flex flex-col gap-4">
                        <h5 className="font-data text-xs text-background/40 tracking-widest font-bold mb-2">SUPPORT</h5>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-white transition-colors">Documentation</a>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-white transition-colors">API Access</a>
                        <a href="#" className="font-sans text-sm text-background/60 hover:text-white transition-colors">Contact Intelligence</a>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8 mt-auto">
                    <p className="font-sans text-xs text-background/40 mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} The Living Doctrine. All rights reserved.
                    </p>
                    <div className="flex gap-6 font-sans text-xs text-background/40">
                        <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-background transition-colors">Cookie Ledger</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
