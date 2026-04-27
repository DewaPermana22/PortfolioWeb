export interface Stack {
    id: number;
    name: string;
    icon: string;
}

export interface StackResponse{
    data : Stack[];
    links: {
        url: string | null;
        label: string;
    }[];
    from: number;
    to: number;
    total: number;
}
