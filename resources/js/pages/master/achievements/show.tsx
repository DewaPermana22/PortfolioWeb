import { Head, router } from '@inertiajs/react';
import { index } from '@/routes/achievements';
import DOMPurify from 'dompurify';
import DashboardPageHeader from '@/components/data/page-header';
import { ArrowLeftIcon } from 'lucide-react';
import ProjectCarousel from '@/components/project_carousel';
import { Achievement } from '@/types/data/Achievement';

export default function ShowAchievementDetail({ detail }: { detail: Achievement }) {
    return (
        <section className="p-6">
            <Head title={`Detail - ${detail.name}`} />

            <DashboardPageHeader
                icon={ArrowLeftIcon}
                title={detail.name}
                description={`The details and highlights of this specific achievement.`}
                buttonText="Back to index"
                buttonRoute={() => router.visit(index(), { replace: true })}
            />

            <div className="mb-6">
                <ProjectCarousel
                    attachments={detail.attachments || []}
                    projectName={detail.name}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 font-sans mb-3">
                        About Achievement
                    </p>
                    <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />
                    <div
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(detail.description || 'No Description')
                        }}
                        className="nunito-medium prose-img:max-w-52 prose-img:rounded-lg prose-img:border prose-img:border-neutral-200 dark:prose-img:border-white/10 prose-headings:font-sans prose-a:text-indigo-400 prose-a:no-underline prose-a:hover:underline prose-a:hover:text-indigo-600 prose prose-neutral dark:prose-invert max-w-none prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50/50 dark:prose-blockquote:bg-indigo-900/50 prose-blockquote:text-indigo-500"
                    />
                </div>
            </div>
        </section>
    );
}

ShowAchievementDetail.layout = (page: any) => ({
    breadcrumbs: [
        { title: 'My Achievement', href: index() },
        { title: 'Detail', href: '#' },
    ],
    children: page,
});
