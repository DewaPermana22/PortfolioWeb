import { ProjectAttachment } from "./ProjectAttachment";
import { TechStack } from "./TechStack";


interface ProjectService{
    id : number;
    name: string;
}

export interface Project {
    id: number;
    name: string;
    tech_stacks : TechStack[]
    description: string;
    attachments: ProjectAttachment[];
    services : ProjectService;
    url: string;
    created_at: string;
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
