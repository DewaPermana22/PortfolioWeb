import { services } from '@/types/data/Services';
import * as Icons from 'lucide-react';
import { Head } from '@inertiajs/react';
import Navbar from '@/components/home_page/navbar';
import { Stack } from '@/types/data/Stack';
import TextLink from '@/components/text-link';
import { listOfServices } from '@/actions/App/Http/Controllers/HomePageController';
import ServicesCard from '@/components/data/services_card';
import Footer from '@/components/home_page/footer';

interface landingPageProps {
    services: services[],
    stack: Stack[]
}

export default function Welcome({ services, stack }: landingPageProps) {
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

            <section className="flex min-h-screen flex-col bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white font-['Instrument_Sans',sans-serif] transition-colors duration-300">
                <Navbar />
                <main id="main-content" className="grow w-full relative pt-20 md:pt-28 pb-20 overflow-hidden">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                        <div className="absolute inset-0 bg-dot-pattern text-indigo-300/50 dark:text-indigo-900 mask-[radial-gradient(ellipse_at_center,white,transparent)]"></div>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-125 w-full max-w-350 bg-indigo-600/10 dark:bg-indigo-600/20 blur-[120px] opacity-80"></div>
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-100 w-150 rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[100px]"></div>
                    </div>
                    <section className="relative z-10 w-full flex flex-col items-center justify-center px-6 text-center max-w-7xl mx-auto" aria-labelledby="hero-heading">
                        <div
                            className="inline-flex items-center rounded-full border border-indigo-500 dark:border-indigo-700 bg-indigo-200 dark:bg-indigo-500/45 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.1)] dark:shadow-[0_0_20px_rgba(79,70,229,0.2)] mb-6"
                            role="status"
                        >
                            1+ years experience
                        </div>
                        <header>
                            <h1 id="hero-heading" className="font-sans text-4xl font-bold leading-[1.1] tracking-tighter text-neutral-700 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                                I'm <span className="bg-linear-to-b from-indigo-400 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">Dewa Permana</span> <br />
                                <span className="text-neutral-700 dark:text-white/90">Junior Software Engineer</span>
                            </h1>
                        </header>
                        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-neutral-500 dark:text-white/50 sm:text-lg font-light md:px-0">
                            Focused on clean architecture and scalable software applications.
                            Transforming complex logic into minimalist user experiences.
                        </p>
                        <nav className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row w-full" aria-label="Hero Actions">
                            <a
                                href="#services"
                                className="w-full sm:w-auto inline-flex items-center justify-center bg-indigo-600 text-white font-bold h-12 rounded-sm px-10 text-sm transition-all duration-300 hover:bg-indigo-700 active:scale-95 shadow-[0_10px_25px_-5px_rgba(79,70,229,0.4)] dark:shadow-[0_0_35px_rgba(79,70,229,0.3)]"
                            >
                                Get Started
                            </a>
                            <a
                                href="#contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center font-bold border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-white bg-white/50 dark:bg-white/5 hover:bg-neutral-50 dark:hover:bg-white/10 h-12 rounded-sm px-10 text-sm transition-all duration-300 shadow-sm"
                            >
                                Get in Touch
                            </a>
                        </nav>
                    </section>
                </main>
            </section>

            {/* Services & Tech Stack  Section */}
            <section id='services' className="relative py-24 overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[900px] h-[600px] bg-indigo-500/10 blur-[150px] dark:bg-indigo-600/20"
                    aria-hidden="true"
                />
                <div className="relative z-10 mx-auto max-w-6xl px-4">
                    <header className="text-center mb-16">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Expertise
                        </p>
                        <h2 className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">
                            How can I help with your next project?
                        </h2>
                    </header>
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
                        {services.map((svc, index) => {
                            const IconComponent = Icons[svc.icon as keyof typeof Icons] as Icons.LucideIcon;
                            return (
                                <ServicesCard index={index} data={svc} icon={IconComponent} />
                            )
                        })}
                    </div>
                </div>

                <TextLink href={listOfServices()} className='flex hover:text-indigo-600 justify-center pt-5'>
                    Show More
                </TextLink>
                <div className="h-24" />

                <div className="relative z-10">
                    <header className="mb-16 text-center px-4">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            STACK
                        </p>
                        <h2 className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">
                            Core development tools.
                        </h2>
                    </header>
                    <div className="relative flex flex-col gap-8">
                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-linear-to-r from-white dark:from-[#0a0a0a] to-transparent md:w-64" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-linear-to-l from-white dark:from-[#0a0a0a] to-transparent md:w-64" />
                        <div className="flex w-max animate-marquee gap-8 pr-8">
                            {[...stack, ...stack].map((tech, i) => (
                                <div key={`top-${i}`} className="flex w-40 flex-none flex-col items-center justify-center gap-3 rounded-2xl p-6 transition-colors hover:border-indigo-500/30">
                                    <img src={`/storage/stacks/${tech.icon}`} alt={tech.name} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                                    <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex w-max animate-marquee-reverse gap-8 pr-8">
                            {[...stack, ...stack].reverse().map((tech, i) => (
                                <div key={`top-${i}`} className="flex w-40 flex-none flex-col items-center justify-center gap-3 rounded-2xl p-6 transition-colors hover:border-indigo-500/30">
                                    <img src={`/storage/stacks/${tech.icon}`} alt={tech.name} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                                    <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer/>
        </>
    );
}
