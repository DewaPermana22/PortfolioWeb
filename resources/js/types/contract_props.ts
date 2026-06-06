import { Client } from './data/Client';
import { ContractDetail } from './data/Contract';
import { Services } from './data/Services';

export interface CreateContractProps {
    services: Services[];
    clients: Client[];
}

export interface EditContractProps {
    services: Services[];
    clients: Client[];
    contract: ContractDetail;
}
export interface ContractCardProps {
    id: number;
    contract_name: string;
    description?: string;
    fee: number;
    start_date: string;
    due_date: string | null;
    is_completed: boolean;
    category?: string;
}
