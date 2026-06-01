import { EmptyStateProps } from "@/types/data/custom-dashboard/dashboard"

export const EmptyDashboardState = ({ title, description, className = "" }: EmptyStateProps) => {
    return (
        <div className={`flex flex-col items-center justify-center text-center py-12 ${className}`}>
            <img
                src="/empty.webp"
                alt="No Data"
                className="w-40 h-auto opacity-80 mb-4"
            />
            <p className="text-sm text-muted-foreground font-medium">
                {title || 'No data available'}
            </p>
            <p className="text-xs text-muted-foreground/70">
                {description || 'Please add new data to see it here.'}
            </p>
        </div>
    );
};