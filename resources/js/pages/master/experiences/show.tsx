import { Head, router } from '@inertiajs/react';
import { index } from '@/routes/work-experiences';
import DOMPurify from 'dompurify';
import DashboardPageHeader from '@/components/data/page-header';
import { ArrowLeftIcon } from 'lucide-react';
import ProjectCarousel from '@/components/project_carousel';
import { Experience } from '@/types/data/Experience';

export default function ShowExperienceDetail({ detail }: { detail: Experience }) {
    return (
        <section className="p-6">
            <Head title={'Detail Experiences'} />

            <DashboardPageHeader
                icon={ArrowLeftIcon}
                title="Experience Details"
                description="View full information and historical data for this career history entry."
                buttonText="Back to Index"
                buttonRoute={() => router.visit(index(), { replace: true })}
            />

            <div className="mb-6">
                <ProjectCarousel
                    attachments={detail.attachments || []}
                    projectName={detail.job_position}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                        About Work Experience
                    </p>
                    <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />
                    <div
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(detail.description)
                        }}
                        className="nunito-medium prose-img:max-w-52 prose-img:rounded-lg prose-img:border prose-img:border-neutral-200 dark:prose-img:border-white/10 prose-headings:font-sans prose-a:text-indigo-400 prose-a:no-underline prose-a:hover:underline prose-a:hover:text-indigo-600 prose prose-neutral dark:prose-invert max-w-none prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50/50 dark:prose-blockquote:bg-indigo-900/50 prose-blockquote:text-indigo-500"
                    />
                </div>

                {/* <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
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
                                className="shrink-0 text-xs nunito-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 px-3 py-1.5 rounded-md hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
                            >
                                Visit
                            </a>
                        </div>
                    </div>
                )} */}
            </div>
        </section>
    );
}

ShowExperienceDetail.layout = (page: any) => ({
    breadcrumbs: [
        { title: 'Experiences', href: index() },
        { title: 'Detail', href: '#' },
    ],
    children: page,
});