import { Head, router } from '@inertiajs/react';
import { index } from '@/routes/work-experiences';
import DOMPurify from 'dompurify';
import DashboardPageHeader from '@/components/data/page-header';
import { ArrowLeftIcon, BriefcaseIcon, CalendarIcon, MapPinIcon, MonitorIcon } from 'lucide-react';
import ProjectCarousel from '@/components/project_carousel';
import { Experience } from '@/types/data/Experience';

export default function ShowExperienceDetail({ detail }: { detail: Experience }) {

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <div className="flex flex-col gap-6">
                    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                            Employment Details
                        </p>
                        <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-4" />
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <BriefcaseIcon className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
                                <div>
                                    <h4 className="text-sm nunito-semibold text-neutral-800 dark:text-neutral-200 font-sans">
                                        {detail.job_position}
                                    </h4>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400 nunito-medium mt-0.5">
                                        {detail.company_name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPinIcon className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                                <div>
                                    <h5 className="text-xs font-semibold text-neutral-400 font-sans uppercase tracking-wider">Location</h5>
                                    <p className="text-xs text-neutral-700 dark:text-neutral-300 nunito-semibold mt-0.5">
                                        {detail.company_location}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MonitorIcon className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                                <div>
                                    <h5 className="text-xs font-semibold text-neutral-400 font-sans uppercase tracking-wider">Job Setup</h5>
                                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                                        <span className="inline-flex items-center px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded text-[11px] nunito-semibold text-neutral-700 dark:text-neutral-300 capitalize">
                                            {detail.work_type}
                                        </span>
                                        <span className="inline-flex items-center px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 rounded text-[11px] nunito-semibold text-indigo-700 dark:text-indigo-400 capitalize">
                                            {detail.job_type}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CalendarIcon className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                                <div>
                                    <h5 className="text-xs font-semibold text-neutral-400 font-sans uppercase tracking-wider">Time Period</h5>
                                    <p className="text-xs text-neutral-700 dark:text-neutral-300 nunito-semibold mt-0.5">
                                        {formatDate(detail.start_date)} — {detail.end_date ? formatDate(detail.end_date) : 'Present'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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
