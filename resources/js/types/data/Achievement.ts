import { AchievementAttachment } from './AchivementAttachment';

export interface Achievement {
    id: number;
    name: string;
    description: string | null;
    icon: string | null;
    issued_date: Date;
    issued_by: string;
    attachments: AchievementAttachment[];
}

export interface AchievementResponse {
    data: Achievement[];
    links: {
        url: string | null;
        label: string;
    }[];
    from: number;
    to: number;
    total: number;
}
