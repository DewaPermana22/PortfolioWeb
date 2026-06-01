import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/data/data-table";
import DashboardPageHeader from "@/components/data/page-header";
import Pagination from "@/components/data/pagination";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { index } from "@/routes/stacks";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, PencilIcon, Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { ServiceResponse, Services } from "@/types/data/Services";
import { create, destroy, edit } from "@/routes/services";
import { EmptyDashboardState } from "@/components/data/empty-state-table";

export default function ServicesList({ services }: { services: ServiceResponse }) {
    const tableHeaders = ['ID', 'Name', 'Description', 'Action'];
    const { flash } = usePage().props as any;

    useEffect(() => {
        if (flash.success) {
            toast.success("Success!", {
                description: flash.success,
                icon: <CheckCircle2Icon />,
            });

            flash.success = null
        }

        if (flash.error) {
            toast.error("An error occured!", {
                description: flash.error,
                icon: <AlertCircleIcon />,
            });
        }
    }, [flash]);

    return (
        <section className="p-6">
            <Head title="Service" />
            <DashboardPageHeader
                title="Service Catalog"
                description="Manage and organize the professional services you offer to your clients."
                buttonText="Add Service"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {services.data.length > 0 ? (
                        services.data.map((svr: Services) => (
                            <tr key={svr.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle text-xs">{svr.id}</td>
                                <td className="p-4 align-middle font-medium">
                                    {svr.name}
                                </td>
                                <td className="p-4 align-middle font-medium">{svr.description}</td>
                                <td className="p-4 pr-8 align-middle text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <IconButton title="Edit Service" label='Edit Service' variant="warning" icon={PencilIcon} onClick={() => { router.visit(edit(svr.id)) }} />
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <IconButton title="Delete Service" label='Delete Service' variant="error" icon={Trash2Icon} />
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Are you sure?</DialogTitle>
                                                    <DialogDescription>
                                                        This action cannot be undone. This will permanently delete the <strong>{svr.name}</strong> data.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button variant="outline">Cancel</Button>
                                                    </DialogClose>
                                                    <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm" onClick={() => { router.delete(destroy(svr.id)) }}>
                                                        Yes, Delete
                                                    </Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={tableHeaders.length || 6}>
                                <EmptyDashboardState title='No services found.' description='Try adding a new service to get started.' />
                            </td>
                        </tr>
                    )}
                </DataTable>
                <Pagination meta={services} />
            </article>
        </section>
    );
}

ServicesList.layout = {
    breadcrumbs: [
        { title: 'Services', href: index() },
    ],
};
