import { ProjectAttachment } from "./ProjectAttachment";
import { TechStack } from "./TechStack";

export interface Project {
    id: number;
    name: string;
    tech_stacks : TechStack[]
    description: string;
    attachments: ProjectAttachment[];
    url: string;
}

export interface ProjectResponse{
    data : Project[];
    links: {
        url: string | null;
        label: string;
    }[];
    from: number;
    to: number;
    total: number;
}
