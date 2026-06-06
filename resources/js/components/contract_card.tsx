import { CalendarDaysIcon } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ContractCardProps } from '@/types/contract_props';
import { show } from '@/routes/contracts';
import { router } from '@inertiajs/react';
import { formatRupiah, getStatusDetails } from '@/lib/utils';


const ContractCard = ({
    id,
    contract_name,
    description,
    fee,
    start_date,
    due_date,
    is_completed,
    category = "General"
}: ContractCardProps) => {

    const status = getStatusDetails(is_completed, due_date || null);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <article
            role="listitem"
            className="group flex flex-col justify-between rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 p-6 transition-all hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5 dark:hover:shadow-indigo-400/5"
        >
            <div>
                <div className='flex items-center justify-between gap-2 mb-3'>
                    <Badge variant="secondary" className="text-xs">
                        {category}
                    </Badge>
                </div>
                <h3 className="font-sans text-lg font-semibold text-neutral-900 dark:text-white">
                    {contract_name}
                </h3>
                <p className="text-base font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                    {formatRupiah(fee)}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-neutral-500 dark:text-neutral-400 nunito-medium bg-neutral-50 dark:bg-white/5 p-2 rounded-lg w-fit">
                    <CalendarDaysIcon size={14} className="text-neutral-400" />
                    {due_date ? (
                        <div className="flex items-center gap-2">
                            <span>{formatDate(start_date)}</span>
                            <span className="text-neutral-300 dark:text-neutral-600">—</span>
                            <span className={`flex items-center gap-1 ${new Date(due_date) < new Date() && !is_completed ? 'text-rose-500 nunito-semibold' : ''}`}>
                                {formatDate(due_date)}
                            </span>
                        </div>
                    ) : (
                        <p className="flex items-center gap-1">
                            Started on <span>{formatDate(start_date)}</span>
                        </p>
                    )}
                </div>
                <p className="mt-3 nunito-regular text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 text-justify line-clamp-3">
                    {description || "No description provided."}
                </p>
            </div>
            <div className='flex items-center justify-between mt-6 pt-4 border-t border-neutral-100 dark:border-white/5'>
                <Badge variant="outline" className={`nunito-medium px-2.5 py-0.5 rounded-full ${status.className}`}>
                    {status.text}
                </Badge>
                <Button onClick={() => router.visit(show(id))} className='cursor-pointer text-white' size="sm">
                    Detail
                </Button>
            </div>
        </article>
    );
};

export default ContractCard;