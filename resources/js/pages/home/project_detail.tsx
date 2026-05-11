import React, { useState } from 'react'
import DOMPurify from "dompurify";
import { Head } from '@inertiajs/react'
import { Calendar, ChevronLeft, ChevronRight, ExternalLink, Cpu, GlobeIcon } from 'lucide-react'
import Navbar from '@/components/home_page/navbar'
import Footer from '@/components/home_page/footer'
import { Project } from '@/types/data/Projects'
import { Button } from '@/components/ui/button'
import { TechStackBadge } from '@/components/data/tech_stack_badge'

const ProjectDetail = ({ project }: { project: Project }) => {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = () => {
        setCurrentImage((prev) => (prev === project.attachments.length - 1 ? 0 : prev + 1));
    };

    const prevImage = () => {
        setCurrentImage((prev) => (prev === 0 ? project.attachments.length - 1 : prev - 1));
    };

    console.log(project)
    return (
        <>
            <Head title={`Detail - ${project.name}`} />
            <div className="relative min-h-screen bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white transition-colors duration-300">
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
                <main className="relative z-10 pt-12 pb-24">
                    <section className="mx-auto max-w-6xl px-4">
                        <header className="mb-12">
                            <h1 className="font-sans font-bold text-3xl text-neutral-900 dark:text-white md:text-5xl tracking-tight">
                                {project.name}
                            </h1>
                        </header>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-8 space-y-8">
                                <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                                    {project.attachments.length > 0 ? (
                                        <>
                                            <img
                                                src={project.attachments[currentImage].attachment}
                                                alt={`${project.name} view ${currentImage + 1}`}
                                                className="h-full w-full object-cover transition-all duration-500"
                                            />
                                            {project.attachments.length > 1 && (
                                                <>
                                                    <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-neutral-200 dark:border-white/10">
                                                        <ChevronLeft size={20} />
                                                    </button>
                                                    <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-neutral-200 dark:border-white/10">
                                                        <ChevronRight size={20} />
                                                    </button>
                                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                                        {project.attachments.map((_, i) => (
                                                            <div key={i} className={`h-1 rounded-full transition-all ${currentImage === i ? 'w-8 bg-indigo-600' : 'w-2 bg-neutral-400/50'}`} />
                                                        ))}
                                                    </div>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-neutral-400">No images available</div>
                                    )}
                                </div>
                                <div className="space-y-4">
                                    <h2 className="text-xl nunito-bold tracking-tight">Project Overview</h2>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: DOMPurify.sanitize(project.description)
                                        }}
                                        className="nunito-medium prose-headings:font-sans prose-a:text-indigo-400 prose-a:no-underline prose-a:hover:underline prose-a:hover:text-indigo-600 prose prose-neutral dark:prose-invert max-w-none prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50/50 dark:prose-blockquote:bg-indigo-900/50 prose-blockquote:text-indigo-500"
                                    />
                                </div>
                            </div>
                            <aside className="lg:col-span-4 sticky top-8">
                                <div className="rounded-xl border border-neutral-200 dark:border-white/10 p-6 backdrop-blur-md space-y-6">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 nunito-semibold tracking-wider">
                                            <Cpu size={16} />
                                            <span>Tech Stack</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech_stacks?.map((stack) => (
                                                <TechStackBadge key={stack.id} name={stack.name} iconUrl={stack.icon} />
                                            ))}
                                        </div>
                                    </div>
                                    <hr className="border-neutral-200 dark:border-white/10" />
                                    <div className="space-y-1.5">
                                        <div className="flex nunito-semibold items-center gap-2 text-neutral-500 dark:text-neutral-400">
                                            <Calendar size={16} />
                                            <span>Published On</span>
                                        </div>
                                        <p className="nunito-regular text-neutral-900 dark:text-white">
                                            {new Date(project.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric', day: 'numeric' })}
                                        </p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="flex nunito-semibold items-center gap-2 text-neutral-500 dark:text-neutral-400">
                                            <GlobeIcon size={16} />
                                            <span>Category</span>
                                        </div>
                                        {project.services ? (
                                            <p className="nunito-regular text-neutral-900 dark:text-white">
                                                {project.services.name}
                                            </p>
                                        ) : (
                                            <p className="nunito-regular leading-relaxed text-neutral-500 dark:text-white/60">
                                                Uncategorized
                                            </p>
                                        )}
                                    </div>
                                    <div className="pt-2">
                                        <Button asChild className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shadow-lg shadow-indigo-600/20">
                                            <a href={project.url || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                                                Visit Project <ExternalLink size={16} />
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        </>
    )
}

export default ProjectDetail
