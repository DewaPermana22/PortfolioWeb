import DashboardPageHeader from "@/components/data/page-header";
import { create, index } from "@/routes/contracts";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, FileSignatureIcon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

export default function ContractList() {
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
        </section>
    );
}

ContractList.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index() },
    ],
};
