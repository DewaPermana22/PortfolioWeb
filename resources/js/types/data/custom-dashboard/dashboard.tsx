import { LucideIcon } from "lucide-react";
import { EnumTypes, Experience } from "../Experience";
import { Stack } from "../Stack";
import { Project } from "../Projects";
import { Services } from "../Services";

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

export type PreviewItem = {
    url: string | null;
    type: string;
    name: string;
    isOld: boolean;
};

interface BaseProjectProps {
    tech_stack: Stack[];
    services: Services[];
}
interface BaseExperienceProps {
    job_types: EnumTypes[];
    work_types: EnumTypes[];
}

export type CreateProjectProps = BaseProjectProps
export type EditProjectProps = BaseProjectProps & {
    project: Project;
}
export type CreateExperienceProps = BaseExperienceProps
export type EditExperienceProps = BaseExperienceProps & {
    experience: Experience;
}

export type StatCardProps = {
    label: string;
    value: string;
    subvalue?: string | null;
    iconName?: LucideIcon;
}

export interface DashboardData{
    project_total: number;
    achievement_total: number;
    techstack_total: number;
    service_total: number;
}

export type EmptyStateProps = {
    title?: string;
    description?: string;
    className?: string;
}
