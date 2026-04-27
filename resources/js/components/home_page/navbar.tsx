import React, { useState } from 'react';
import { Button } from '../ui/button';
import IconButton from '../ui/icon-button';
import { DownloadIcon } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 z-[100] w-full border-b border-white/10 bg-[#0a0a0a]/70 backdrop-blur-xl px-6 py-4">
            <div className="mx-auto max-w-6xl">
                <div className="flex items-center justify-between">
                    {/* Logo - Semantik dengan tag <a> */}
                    <a href="/" className="font-sans text-lg font-bold tracking-tighter text-white">
                        Dewa Permana
                    </a>

                    {/* Desktop Menu - Hidden on Mobile */}
                    <div className="hidden items-center gap-6 md:flex">
                        <a href="#projects" className="text-sm text-white/70 transition-colors hover:text-white">
                            Project
                        </a>
                        <a href="#experiences" className="text-sm text-white/70 transition-colors hover:text-cloud">
                            Experiences
                        </a>
                        <a href="#achievements" className="text-sm text-white/70 transition-colors hover:text-cloud">
                            Achievement
                        </a>

                        <IconButton 
                        icon={DownloadIcon}
                        text="Download CV"
                        label="Download CV"
                         className='inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-white font-semibold shadow h-8 rounded-md px-3 text-xs'
                        />
                    </div>

                    {/* Mobile Toggle - Hamburger Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex flex-col gap-1.5 md:hidden focus:outline-none"
                        aria-label="Toggle Menu"
                        aria-expanded={isOpen}
                    >
                        <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`}></span>
                        <span className={`h-0.5 w-6 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu - Dropdown from top */}
            <div
                className={`absolute left-0 top-full w-full border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl transition-all duration-300 ease-in-out md:hidden ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}
            >
                <div className="flex flex-col gap-4 px-6 py-6">
                    <a href="#projects" onClick={() => setIsOpen(false)} className="text-sm text-white/70 hover:text-white transition-colors">
                        Project
                    </a>
                    <a href="#experiences" onClick={() => setIsOpen(false)} className="text-sm text-white/70 hover:text-white transition-colors">
                        Experiences
                    </a>
                    <a href="#achievements" onClick={() => setIsOpen(false)} className="text-sm text-white/70 hover:text-white transition-colors">
                        Achievement
                    </a>
                    <a
                        href="/cv-dewa-permana.pdf"
                        className="inline-flex w-full items-center justify-center bg-ind text-black font-semibold h-10 rounded-md text-xs shadow-lg"
                    >
                        Download CV
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;