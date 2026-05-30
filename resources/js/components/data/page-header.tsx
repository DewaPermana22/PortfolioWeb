import { PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Heading from '@/components/heading';
import { DashboardPageHeaderProps } from '@/types/data/custom-dashboard/dashboard';


export default function DashboardPageHeader({
    title,
    description,
    buttonText,
    buttonRoute,
    icon: Icon = PlusIcon
}: DashboardPageHeaderProps) {
    return (
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
            <Heading title={title} description={description} />
            {buttonText && buttonRoute && (
                <Button
                    className="cursor-pointer text-white"
                    onClick={buttonRoute}
                >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {buttonText}
                </Button>
            )}
        </header>
    );
}
