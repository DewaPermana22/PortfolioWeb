import { ProjectAttachment } from "./data/ProjectAttachment";
import { TechStack } from "./data/TechStack";

export type ProjectCardProps ={
    id : number;
    title: string;
    description: string;
    attachments: ProjectAttachment[];
    techStacks: TechStack[];
    url?: string;
}