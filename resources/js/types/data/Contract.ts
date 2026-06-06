import { Client } from "./Client";
import { Services } from "./Services";

export interface Contract {
    id: number;
    contract_name: string;
    start_date: string; 
    due_date: string;
    description: string | null;
    service: Services;
    fee: number;
    is_completed: boolean;  
}

export interface ContractDetail{
    id: number;
    contract_name: string;
    client: Client;
    start_date: string; 
    due_date: string;
    complete_date: string | null;
    description: string | null;
    service: Services;
    fee: number;
    payment_method: 'cash' | 'qris' | 'transfer' | null;
    wallet_or_bank: 'bri' | 'gopay' | 'dana' | 'bank_jago' | null;
    payment_status: 'unpaid' | 'partialy_paid' | 'completed'; 
    is_completed: boolean;  
}
