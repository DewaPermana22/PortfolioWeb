import Footer from '@/components/home_page/footer';
import Navbar from '@/components/home_page/navbar';
import { Head } from '@inertiajs/react';
import { Loader, LucideFolderMinus } from 'lucide-react';
import type { PropsWithChildren } from 'react';

interface HomeLayoutProps {
    pageTitle?: string;
    heading?: string;
    description?: string;
}

const HomeLayout = ({ children, pageTitle, heading, description }: PropsWithChildren<HomeLayoutProps>) => {
    return (
        <>
            <Head title={pageTitle || 'Portfolio'} />
            <div className="relative min-h-screen bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white transition-colors duration-300 overflow-hidden">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0
                        [background-image:linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)]
                        dark:[background-image:linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]
                        [background-size:40px_40px]
                        [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
                    </div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-[1200px] bg-indigo-600/10 dark:bg-indigo-500/20 blur-[120px] opacity-70"></div>
                </div>
                <Navbar />
                <main className="relative z-10 pt-12 pb-18">
                    <section className="mx-auto max-w-6xl px-4">
                        <header className="mb-12">
                            <h1 className="font-sans font-bold text-3xl text-neutral-900 dark:text-white md:text-5xl tracking-tight">
                                {heading || 'Hello World'}
                            </h1>
                            <p className="mt-3 nunito-medium text-lg text-neutral-500 dark:text-white/60">
                                {description || 'lorem ipsum dolor sit amet adipicing elit.'}
                            </p>
                        </header>
                        {children}
                    </section>
                </main>
                <Footer />
            </div>
        </>
    );
};

export default HomeLayout;
