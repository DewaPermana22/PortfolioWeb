import { Services } from '@/types/data/Services';
import * as Icons from 'lucide-react';
import { Head, useForm } from '@inertiajs/react';
import Navbar from '@/components/home_page/navbar';
import { Stack } from '@/types/data/Stack';
import TextLink from '@/components/text-link';
import { listOfServices } from '@/actions/App/Http/Controllers/HomePageController';
import ServicesCard from '@/components/data/services_card';
import Footer from '@/components/home_page/footer';
import { Textarea } from '@/components/ui/textarea';
import IconButton from '@/components/ui/icon-button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Project } from '@/types/data/Projects';
import ProjectCard from '@/components/data/project_card';

interface landingPageProps {
    services: Services[];
    stack: Stack[];
    recent_projects: Project[];
}

export default function Welcome({ services, stack, recent_projects }: landingPageProps) {
    useEffect(() => {
        AOS.init({ duration: 800, once: false });
    }, []);

    const form = useForm({
        name: '',
        email: '',
        message: '',
    });

    const { data, setData, post, processing, errors } = form;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // post(router('contact.send'));
    };

    return (
        <>
            <Head title='Software Engineer'>
                <meta name="description" content="Official portfolio of Dewa Permana, a Junior Software Engineer based in Jember. Specialized in clean architecture, minimalist UI/UX design, and scalable digital solutions." />
                <meta name="keywords" content="Dewa Permana, Software Engineer, Web Developer Jember, Clean Architecture, Minimalist UI Design, React Developer, Laravel Portfolio" />
                <meta property="og:title" content="Dewa Permana | Software Engineer & Web Developer" />
                <meta property="og:description" content="Building high-performance applications with a focus on logic and modern aesthetics." />
                <meta property="og:image" content="/images/og-preview.png" />
                <link rel="canonical" href="https://dewapermana.com" />
            </Head>
            <div className="flex min-h-screen flex-col bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white transition-colors duration-300">
                <Navbar />
                <main id="main-content" className="grow w-full relative pt-20 md:pt-28 pb-20 overflow-hidden">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                        <div className="absolute inset-0 bg-dot-pattern text-indigo-300/50 dark:text-indigo-900 mask-[radial-gradient(ellipse_at_center,white,transparent)]"></div>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-125 w-full max-w-350 bg-indigo-600/10 dark:bg-indigo-600/20 blur-[120px] opacity-80"></div>
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-100 w-150 rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[100px]"></div>
                    </div>
                    <article className="relative z-10 w-full flex flex-col items-center justify-center px-6 text-center max-w-7xl mx-auto" data-aos="fade-up">
                        <div className="inline-flex items-center nunito-bold rounded-full border border-indigo-500 dark:border-indigo-700 bg-indigo-200 dark:bg-indigo-500/45 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.1)] dark:shadow-[0_0_20px_rgba(79,70,229,0.2)] mb-6" role="status">
                            1+ years experience
                        </div>
                        <header>
                            <h1 className="font-sans text-4xl font-bold leading-[1.1] tracking-tighter text-neutral-700 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                                I'm <span className="bg-linear-to-b from-indigo-400 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">Dewa Permana</span> <br />
                                <span className="text-neutral-700 dark:text-white/90">Junior Software Engineer</span>
                            </h1>
                        </header>
                        <p className="mx-auto mt-8 nunito-regular max-w-xl text-base leading-relaxed text-neutral-500 dark:text-white/50 sm:text-lg font-light md:px-0">
                            Focused on clean architecture and scalable software applications.
                            Transforming complex logic into minimalist user experiences.
                        </p>
                        <nav className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row w-full" aria-label="Hero Actions">
                            <a href="#services" className="w-full sm:w-auto inline-flex items-center justify-center bg-indigo-600 text-white nunito-bold h-12 rounded-sm px-10 text-sm transition-all duration-300 hover:bg-indigo-700 active:scale-95 shadow-[0_10px_25px_-5px_rgba(79,70,229,0.4)] dark:shadow-[0_0_35px_rgba(79,70,229,0.3)]">
                                Get Started
                            </a>
                            <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center nunito-bold border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-white bg-white/50 dark:bg-white/5 hover:bg-neutral-50 dark:hover:bg-white/10 h-12 rounded-sm px-10 text-sm transition-all duration-300 shadow-sm">
                                Get in Touch
                            </a>
                        </nav>
                    </article>
                </main>
            </div>
            <section id="services" className="relative py-24 overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
                <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-225 h-125 bg-indigo-500/10 blur-[150px] dark:bg-indigo-600/15" aria-hidden="true" />
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-250 h-150 bg-indigo-500/5 blur-[160px] dark:bg-indigo-600/10" aria-hidden="true" />
                <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-225 h-125 bg-indigo-500/10 blur-[150px] dark:bg-indigo-600/15" aria-hidden="true" />
                <div className="relative z-10 mx-auto max-w-6xl px-4">
                    <header className="text-center mb-16" data-aos="fade-up">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Expertise</p>
                        <h2 className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">How can I help with your next project?</h2>
                    </header>
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list" data-aos="fade-up">
                        {services.map((svc, index) => {
                            const IconComponent = Icons[svc.icon as keyof typeof Icons] as Icons.LucideIcon;
                            return <ServicesCard key={svc.id || index} index={index} data={svc} icon={IconComponent} />
                        })}
                    </div>
                    <div className='w-full text-center pt-8' data-aos="fade-up">
                        <TextLink href={listOfServices()} className="w-fit hover:text-indigo-600 justify-center">Show More</TextLink>
                    </div>
                </div>
                <div className="h-32" />
                <div className="relative z-10">
                    <header className="mb-16 text-center px-4" data-aos="fade-up">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">STACK</p>
                        <h2 className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">Core development tools.</h2>
                    </header>
                    <div className="relative flex flex-col gap-8">
                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-linear-to-r from-white dark:from-[#0a0a0a] to-transparent md:w-64" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-linear-to-l from-white dark:from-[#0a0a0a] to-transparent md:w-64" />
                        <div className="flex w-max animate-marquee gap-8 pr-8">
                            {[...stack, ...stack].map((tech, i) => (
                                <div key={`top-${i}`} className="flex w-40 flex-none flex-col items-center justify-center gap-3 rounded-2xl p-6 transition-colors hover:border-indigo-500/30">
                                    <img src={`/storage/stacks/${tech.icon}`} alt={`${tech.name} icon`} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                                    <span className="text-xs nunito-medium text-neutral-500 dark:text-neutral-400">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex w-max animate-marquee-reverse gap-8 pr-8">
                            {[...stack, ...stack].reverse().map((tech, i) => (
                                <div key={`rev-${i}`} className="flex w-40 flex-none flex-col items-center justify-center gap-3 rounded-2xl p-6 transition-colors hover:border-indigo-500/30">
                                    <img src={`/storage/stacks/${tech.icon}`} alt={`${tech.name} icon`} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                                    <span className="text-xs nunito-medium text-neutral-500 dark:text-neutral-400">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="h-32" />
                <div id="projects" className="relative z-10 mx-auto max-w-6xl px-4">
                    <header className="text-center mb-16" data-aos="fade-up">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Portfolio</p>
                        <h2 className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">Latest Developments.</h2>
                    </header>
                    {/* Taruh layout list atau grid item project kamu di sini */}
                    <div className="mt-14 text-center text-neutral-400 dark:text-neutral-500" data-aos="fade-up">
                        {recent_projects.map((last, i) => (
                            <ProjectCard key={i}
                                id={last.id}
                                title={last.name}
                                description={last.description}
                                techStacks={last.tech_stacks}
                                attachments={last.attachments} />
                        ))}
                    </div>
                </div>
                <div className="h-32" />
                <div id="contact" className="relative z-10 max-w-6xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                        <div className="w-full lg:w-1/2" data-aos="fade-right">
                            <header className="mb-10">
                                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Ready for your project?</p>
                                <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight dark:text-white">Let's build something great together.</h2>
                            </header>
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-y-5">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name" className="flex gap-1">Name <span className="text-destructive">*</span></Label>
                                        <Input id="name" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="e.g. John Doe" required className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500" />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="email" className="flex gap-1">Email <span className="text-destructive">*</span></Label>
                                        <Input id="email" name="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder="e.g. john@example.com" required className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500" />
                                        <InputError message={errors.email} />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="message" className="flex gap-1">Your Message <span className="text-destructive">*</span></Label>
                                    <Textarea id="message" name="message" value={data.message} onChange={(e) => setData('message', e.target.value)} placeholder="How can I help you?" required className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500" />
                                    <InputError message={errors.message} />
                                </div>
                                <IconButton type="submit" disabled={processing} text={processing ? 'Sending...' : 'Send Message'} icon={Icons.SendHorizonalIcon} />
                            </form>
                        </div>
                        <div className="w-full hidden md:flex lg:w-1/2 justify-center lg:justify-end" data-aos="fade-left">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-all duration-500"></div>
                                <img src="kontak.svg" alt="Contact Dewa Permana Illustration" className="relative w-full max-w-100 md:max-w-112.5 object-contain drop-shadow-2xl" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
