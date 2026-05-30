import { Services } from "./Services";

export interface Contract {
    id: number;
    contract_name: string;
    client_id: number;
    start_date: string; 
    due_date: string;
    description: string | null;
    service: Services;
    fee: number;
    payment_method: 'cash' | 'qris' | 'transfer' | null;
    wallet_or_bank: 'bri' | 'gopay' | 'dana' | 'bank_jago' | null;
    payment_status: 'unpaid' | 'partialy_paid' | 'completed'; 
    is_completed: boolean; 
    created_at: string;
    updated_at: string;
    deleted_at: string | null; 
}