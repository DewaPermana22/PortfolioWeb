import DOMPurify from "dompurify";
import { Head } from '@inertiajs/react'
import { Calendar, ExternalLink, Cpu, GlobeIcon } from 'lucide-react'
import Navbar from '@/components/home_page/navbar'
import Footer from '@/components/home_page/footer'
import { Project } from '@/types/data/Projects'
import { TechStackBadge } from '@/components/data/tech_stack_badge'
import ProjectCarousel from '@/components/project_carousel';
import IconButton from "@/components/ui/icon-button";

const ProjectDetail = ({ project }: { project: Project }) => {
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
                                <ProjectCarousel attachments={project.attachments} projectName={project.name} />
                                <div className="space-y-4">
                                    <h2 className="text-xl nunito-bold tracking-tight">Project Overview</h2>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: DOMPurify.sanitize(project.description)
                                        }}
                                        className="nunito-medium prose-img:max-w-52 prose-img:rounded-lg prose-img:border prose-img:border-neutral-200 dark:prose-img:border-white/10 text-justify prose-strong:font-bold marker:text-indigo-600 prose-headings:font-sans prose-a:text-indigo-400 prose-a:no-underline prose-a:hover:underline prose-a:hover:text-indigo-600 prose prose-neutral dark:prose-invert max-w-none prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50/50 dark:prose-blockquote:bg-indigo-900/50 prose-blockquote:text-indigo-500"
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
                                        <IconButton onClick={() => window.open(project.url, '_blank')} text="Visit Project" icon={ExternalLink} className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shadow-lg shadow-indigo-600/20" />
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

export default ProjectDetail;
