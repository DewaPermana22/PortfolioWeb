import { Head, Link, usePage } from '@inertiajs/react';
import Navbar from '@/components/home_page/navbar';
import React from 'react';

export default function Welcome() {
    return (
        <>
            <Head title="Portfolio">
                <meta name="description" content="Portfolio Dewa Permana, seorang Junior Software Engineer yang berfokus pada arsitektur bersih dan solusi digital lintas platform." />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
                
               
            </Head>

            <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white font-['Instrument_Sans',sans-serif]">
                {/* Navigasi Utama */}
                <Navbar />
                
                <main id="main-content" className="grow w-full relative pt-24 md:pt-42 pb-20 overflow-hidden">
                    
                    {/* --- BACKGROUND ELEMENTS (Aria-hidden agar tidak dibaca screen reader) --- */}
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                        {/* Dot Pattern */}
                        <div className="absolute inset-0 bg-dot-pattern text-indigo-900 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>
                        
                        {/* Gradient Aura Utama */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-[1400px] bg-indigo-600/20 blur-[120px] opacity-80"></div>
                        
                        {/* Secondary Center Glow */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-indigo-600/10 blur-[100px]"></div>
                    </div>

                    {/* --- HERO CONTENT --- */}
                    <section className="relative z-10 w-full flex flex-col items-center justify-center px-6 text-center max-w-7xl mx-auto" aria-labelledby="hero-heading">
                        
                        {/* 1. Experience Badge */}
                        <div 
                            className="inline-flex items-center rounded-full border border-indigo-700 bg-indigo-500/45 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.2)] mb-6"
                            role="status"
                            aria-label="Current Experience"
                        >
                            1+ years experience
                        </div>
                        
                        {/* 2. Headline */}
                        <header>
                            <h1 id="hero-heading" className="font-sans text-4xl font-bold leading-[1.1] tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                                I'm <span className="bg-gradient-to-b from-indigo-300 via-indigo-500 to-indigo-600 bg-clip-text text-transparent">Dewa Permana</span> <br />
                                <span className="text-white/90">Junior Software Engineer</span>
                            </h1>
                        </header>
                        
                        {/* 3. Sub-headline */}
                        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg font-light md:px-0">
                            Focused on clean architecture and scalable software applications. 
                            Transforming complex logic into minimalist user experiences.
                        </p>
                        
                        {/* 4. CTA Buttons */}
                        <nav className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row w-full" aria-label="Hero Actions">
                            <a 
                                href="#projects" 
                                className="w-full sm:w-auto inline-flex items-center justify-center bg-indigo-600 text-white font-bold h-12 rounded-sm px-10 text-sm transition-all duration-300 hover:bg-indigo-500 active:scale-95 shadow-[0_0_35px_rgba(79,70,229,0.3)]"
                            >
                                Get Started
                            </a>
                            <a 
                                href="#contact" 
                                className="w-full sm:w-auto inline-flex items-center justify-center font-bold border border-white/10 text-white bg-white/5 hover:bg-white/10 h-12 rounded-sm px-10 text-sm transition-all duration-300"
                            >
                                Get in Touch
                            </a>
                        </nav>
                    </section>
                </main>
            </div>
        </>
    );
}