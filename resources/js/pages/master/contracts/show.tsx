import DashboardPageHeader from "@/components/data/page-header";
import { index } from "@/routes/contracts";
import { Head, router } from "@inertiajs/react";
import { ArrowLeftIcon } from "lucide-react";

export default function ShowContractDetail() {
    return (
        <section className="p-6">
            <Head title="Contracts" />
            <DashboardPageHeader
                icon={ArrowLeftIcon}
                title="Contracts "
                description="Overview of your client agreements, project terms, and engagement history."
                buttonText="Back to index "
                buttonRoute={() => router.visit(index(), { replace: true })}
            />

        </section>
    );
}

ShowContractDetail.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index() },
        { title: 'Detail', href: '#' },
    ],
};
