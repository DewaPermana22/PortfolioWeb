import { Button } from "@/components/ui/button";
import DataTable from "@/components/data/data-table";
import { EmptyDashboardState } from "@/components/data/empty-state-table";
import DashboardPageHeader from "@/components/data/page-header";
import Pagination from "@/components/data/pagination";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { create, destroy, edit, index } from "@/routes/stacks";
import { StackResponse } from "@/types/data/Stack";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, PencilIcon, Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

export default function StackList({ stacks }: { stacks: StackResponse }) {
    const tableHeaders = ['ID', 'Icon', 'Name', 'Action'];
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
            <Head title="Stacks" />
            <DashboardPageHeader
                title="Available Stack"
                description="List of technology stacks available for projects."
                buttonText="Add Stack"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {stacks.data.length > 0 ? (
                        stacks.data.map((stack) => (
                            <tr key={stack.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle text-xs">{stack.id}</td>
                                <td className="p-4 align-middle">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded bg-muted flex items-center justify-center overflow-hidden border border-sidebar-border/50">
                                        <img src={`/storage/stacks/${stack.icon}`} alt="" className="size-full object-contain p-1" aria-hidden="true" />
                                    </div>
                                </td>
                                <td className="p-4 align-middle font-medium">{stack.name}</td>
                                <td className="p-4 pr-8 align-middle text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <IconButton label='Edit Stack' variant="warning" icon={PencilIcon} onClick={() => router.visit(edit(stack.id))} />

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <IconButton label='Delete Stack' variant="error" icon={Trash2Icon} />
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Are you sure?</DialogTitle>
                                                    <DialogDescription>
                                                        This action cannot be undone. This will permanently delete the <strong>{stack.name}</strong> data.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button variant="outline">Cancel</Button>
                                                    </DialogClose>
                                                    <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm" onClick={() => router.delete(destroy(stack.id))}>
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
                                <EmptyDashboardState title='No stacks found.' description='Try adding a new technology stack to get started.' />
                            </td>
                        </tr>
                    )}
                </DataTable>
                <Pagination meta={stacks} />
            </article>
        </section>
    );
}

StackList.layout = {
    breadcrumbs: [
        { title: 'Stacks', href: index() },
    ],
};
