import { StatCardProps } from '@/types/data/custom-dashboard/dashboard';
import * as Icons from 'lucide-react';

const StatCard = ({ label, value, subvalue, iconName: IconComponent = Icons.TrendingUp }: StatCardProps) => {
    return (
        <div className="relative overflow-hidden rounded-xl border border-sidebar-border/70 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-sidebar-border dark:bg-neutral-900 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
                <IconComponent />
            </div>
            <div className="min-w-0 flex-1">
                <p className="m-0 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {label}
                </p>
                <h3 className="mt-1 nunito-semibold text-3xl  tracking-tight text-neutral-950 dark:text-white tabular-nums leading-none">
                    {value}
                </h3>
                {subvalue && (
                    <p className="mt-1.5 m-0 text-xs text-neutral-500 dark:text-neutral-400 font-light truncate">
                        {subvalue}
                    </p>
                )}
            </div>
        </div>
    );
};

export default StatCard;
