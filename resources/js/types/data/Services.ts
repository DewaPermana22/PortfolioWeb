export interface services {
    id : number
    name : string
    icon : string
    description : string
}

export interface ServiceResponse{
    data : services[];
        links: {
            url: string | null;
            label: string;
        }[];
        from: number;
        to: number;
        total: number;
}