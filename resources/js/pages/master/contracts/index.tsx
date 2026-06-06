import ContractCard from "@/components/contract_card";
import { EmptyDashboardState } from "@/components/data/empty-state-table";
import DashboardPageHeader from "@/components/data/page-header";
import { create, index } from "@/routes/contracts";
import { Contract } from "@/types/data/Contract";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

export default function ContractList({ contracts }: { contracts: Contract[] }) {
    const { flash } = usePage().props as any;

    useEffect(() => {
        if (flash.success) {
            toast.success("Success!", {
                description: flash.success,
                icon: <CheckCircle2Icon className="w-4 h-4" />,
            });
            flash.success = null;
        }

        if (flash.error) {
            toast.error("An error occurred!", {
                description: flash.error,
                icon: <AlertCircleIcon className="w-4 h-4" />,
            });
            flash.error = null;
        }
    }, [flash]);

    return (
        <section className="p-6">
            <Head title="Contracts" />
            <DashboardPageHeader
                title="Contracts"
                description="Overview of your client agreements, project terms, and engagement history."
                buttonText="Add Contract"
                buttonRoute={() => router.visit(create())}
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {contracts.length > 0 ? (
                    contracts.map((contract, index) => (
                        <ContractCard
                            key={index}
                            id={contract.id}
                            category={contract.service.name}
                            contract_name={contract.contract_name}
                            description={contract.description ? contract.description : "No Description"}
                            fee={contract.fee}
                            start_date={contract.start_date}
                            due_date={contract.due_date || null}
                            is_completed={contract.is_completed}
                        />
                    ))
                ) : (
                    <EmptyDashboardState
                        className="lg:col-span-3 py-16"
                        title="No contracts found"
                        description="Please add new contract data to see it here."
                    />
                )}
            </div>
        </section>
    );
}

ContractList.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index() },
    ],
};
