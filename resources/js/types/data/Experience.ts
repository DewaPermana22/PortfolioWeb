import { ExperienceAttachment } from './ExperienceAttachment';

export interface Experience {
    id: number;
    job_position: string;
    company_name: string;
    company_location: string;
    job_type: string;
    attachments: ExperienceAttachment[];
    work_type: string;
    description: string;
    start_date: string;
    end_date: string;
}

export interface ExperienceResponse {
    data: Experience[];
    links: {
        url: string | null;
        label: string;
    }[];
    from: number;
    to: number;
    total: number;
}

export type EnumTypes = {
    value: string;
    label: string;
};
