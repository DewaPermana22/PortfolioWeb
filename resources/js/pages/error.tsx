import { Button } from "@/components/ui/button";

type ErrorStatus = 403 | 404 | 500;

type Props = {
    status: ErrorStatus;
};

const ERROR_MAP = {
    403: {
        title: 'Access Forbidden',
        description: 'Oops! It looks like you don’t have permission to access this area.',
        image: 'forbidden.svg',
    },
    404: {
        title: 'Page Not Found',
        description: 'The page you are looking for could not be found.',
        image: 'not-found.svg',
    },
    500: {
        title: 'Internal Server Error',
        description: 'Our server needs a coffee break. Please bear with us for a moment.',
        image: 'server-error.svg',
    },
} as const;

export default function Error({ status }: Props) {
    const content = ERROR_MAP[status] ?? ERROR_MAP[404];
    return (
        <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
            <div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-225 h-150 bg-indigo-500/10 blur-[150px] dark:bg-indigo-600/20"
                aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-6xl px-4">
                <div className="flex flex-col items-center text-center">
                    <div className="relative group" data-aos="fade-up">
                        <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-3xl transition-all duration-500"></div>
                        <img
                            src={`/${content.image}`}
                            alt={content.title}
                            className="relative w-full max-w-3/6 mx-auto object-contain drop-shadow-2xl"
                        />
                    </div>
                    <header className="mb-5" data-aos="fade-up" data-aos-delay="100">
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Error {status}
                        </p>
                        <h2 className="mt-2 font-sans text-4xl font-bold text-neutral-900 dark:text-white md:text-5xl tracking-tight">
                            {content.title}
                        </h2>
                        <p className="mt-4 mx-auto max-w-xl nunito-medium text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            {content.description}
                        </p>
                    </header>
                    <Button data-aos="fade-up" data-aos-delay="200" size="lg" className="mb-4 cursor-pointer dark:text-white" onClick={() => window.location.href = '/'}>
                        Back to Homepage
                    </Button>
                </div>
            </div>
        </main>
    );
}
