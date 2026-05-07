export interface Services {
    id : number
    name : string
    icon : string
    description : string
}

export interface ServiceResponse{
    data : Services[];
        links: {
            url: string | null;
            label: string;
        }[];
        from: number;
        to: number;
        total: number;
}