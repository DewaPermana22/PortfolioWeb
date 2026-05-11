import { Head, router } from '@inertiajs/react';
import { index } from '@/routes/my_projects';
import { Project } from '@/types/data/Projects';
import { useState } from 'react';
import DOMPurify from 'dompurify';
import DashboardPageHeader from '@/components/data/page-header';
import { ArrowLeftIcon, Image, MoveLeftIcon, MoveRightIcon } from 'lucide-react';
import IconButton from '@/components/ui/icon-button';
export default function ViewProjectDetail({ detail }: { detail: Project }) {
    const slides = detail.attachments || [];
    const [current, setCurrent] = useState(0);
    const hasMultiple = slides.length > 1;

    return (
        <section className="p-6">
            <Head title={`Detail - ${detail.name}`} />
            <DashboardPageHeader
                icon={ArrowLeftIcon}
                title={detail.name}
                description={`Project ${detail.services.name || 'Uncategorized'}`}
                buttonText="Back to index"
                buttonRoute={() => router.visit(index(), { replace: true })}
            />
            <article className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-900 mb-3">
                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-300 ease-in-out"
                            style={{ transform: `translateX(-${current * 100}%)` }}
                        >
                            {slides.length > 0 ? slides.map((src, i) => (
                                <div key={i} className="min-w-full aspect-16/7 bg-neutral-100 dark:bg-neutral-800">
                                    <img src={src.attachment} alt={`Attachment ${i + 1}`} className="w-full h-full object-cover" />
                                </div>
                            )) : (
                                <div className="min-w-full aspect-16/7 bg-neutral-100 dark:bg-neutral-800 flex flex-col items-center justify-center gap-2 text-neutral-400">
                                    <Image size={40} />
                                    <span className="text-xs font-medium nunito-medium">No image available</span>
                                </div>
                            )}
                        </div>
                    </div>
                    {hasMultiple && (
                        <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
                            <IconButton
                                label='Previous'
                                className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-700 dark:text-neutral-200 disabled:opacity-30 backdrop-blur-sm"
                                icon={MoveLeftIcon} disabled={current === 0}
                                onClick={() => setCurrent(p => Math.max(0, p - 1))} />
                            <IconButton
                                label='Next'
                                className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-700 dark:text-neutral-200 disabled:opacity-30 backdrop-blur-sm"
                                icon={MoveRightIcon} disabled={current === slides.length - 1}
                                onClick={() => setCurrent(p => Math.min(slides.length - 1, p + 1))} />
                        </div>
                    )}
                </div>
                {hasMultiple && (
                    <div className="flex justify-center items-center gap-1.5 py-2.5 border-t border-neutral-100 dark:border-neutral-800">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`h-1.5 rounded-full transition-all duration-200 ${i === current
                                    ? 'bg-neutral-800 dark:bg-white w-4'
                                    : 'bg-neutral-300 dark:bg-neutral-600 w-1.5'
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </article>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                        About Project
                    </p>
                    <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />
                    <div
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(detail.description)
                        }}
                        className="nunito-medium prose-headings:font-sans prose-a:text-indigo-400 prose-a:no-underline prose-a:hover:underline prose-a:hover:text-indigo-600 prose prose-neutral dark:prose-invert max-w-none prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50/50 dark:prose-blockquote:bg-indigo-900/50 prose-blockquote:text-indigo-500"
                    />
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                        Tech Stack
                    </p>
                    <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />
                    <div className="flex flex-wrap gap-1.5">
                        {detail.tech_stacks?.length > 0 ? detail.tech_stacks.map((stack) => (
                            <span
                                key={stack.id}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-md text-xs nunito-semibold text-neutral-700 dark:text-neutral-300"
                            >
                                {stack.icon && <img src={`/storage/stacks/${stack?.icon}`} alt={stack.name} className="w-3.5 h-3.5 object-contain" />}
                                {stack.name}
                            </span>
                        )) : (
                            <span className="text-xs text-neutral-400 italic nunito-regular">No stack listed</span>
                        )}
                    </div>
                </div>
                {detail.url && (
                    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                            Live Link
                        </p>
                        <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm text-neutral-400 truncate nunito-medium flex-1">{detail.url}</span>
                            <a href={detail.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 text-xs nunito-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 px-3 py-1.5 rounded-md"
                            >
                                Visit
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

ViewProjectDetail.layout = (page: any) => ({
    breadcrumbs: [
        { title: 'My Projects', href: index() },
        { title: 'Detail', href: '#' },
    ],
    children: page,
});
