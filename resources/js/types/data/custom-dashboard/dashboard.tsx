import { LucideIcon } from "lucide-react";

export interface DashboardPageHeaderProps {
    title: string;
    description: string;
    buttonText?: string;
    buttonRoute?: () => void;
    icon?: LucideIcon;
}

// Table
export interface DataTableProps {
    headers: string[];
    children: React.ReactNode;
}