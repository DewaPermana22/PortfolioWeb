import { CpuIcon, BriefcaseIcon, TrophyIcon, FolderKanbanIcon } from "lucide-react";
import StatCard from '@/components/stat_card';
import { Head } from '@inertiajs/react';
import { VisitorChart } from '@/components/data/visitor-chart';
import { DashboardData } from '@/types/data/custom-dashboard/dashboard';
import { index } from "@/routes/dashboard";

export default function Dashboard({project_total, techstack_total, service_total, achievement_total} : DashboardData) {
    return (
        <section className="flex flex-col min-h-[calc(100vh-48px)] p-6 box-border">
            <Head title="Dashboard" />
            <div className="flex flex-col flex-1 gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
                    <StatCard iconName={FolderKanbanIcon} label="Projects" value={project_total.toString()} subvalue="Completed" />
                    <StatCard iconName={CpuIcon} label="Tech Stack" value={techstack_total.toString()} subvalue="Technologies" />
                    <StatCard iconName={BriefcaseIcon} label="Services" value={service_total.toString()} subvalue="Offered" />
                    <StatCard iconName={TrophyIcon} label="Achievements" value={achievement_total.toString()} subvalue="Earned" />
                </div>
                <div className="flex-1 min-h-75">
                    <VisitorChart />
                </div>
            </div>
        </section>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: index(),
        },
    ],
};
