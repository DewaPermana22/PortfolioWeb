import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/data/data-table";
import EmptyTable from "@/components/data/empty-state-table";
import DashboardPageHeader from "@/components/data/page-header";
import Pagination from "@/components/data/pagination";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { create, destroy, edit, index } from "@/routes/my_projects";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, PencilIcon, Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { Project, ProjectResponse } from "@/types/data/Projects";

export default function ProjectList({ project }: { project: ProjectResponse }) {
    const tableHeaders = ['Name', 'Description', 'URL', 'Tech Stack', 'Attachment','Action'];
    const { flash } = usePage().props as any;

    useEffect(() => {
        if (flash.success) {
            toast.success("Success!", {
                description : flash.success,
                icon: <CheckCircle2Icon />,
            });

            flash.success = null
        }

        if (flash.error) {
            toast.error("An error occured!", {
                description : flash.error,
                icon: <AlertCircleIcon />,
            });
        }
    }, [flash]);

    return (
        <section className="p-6">
            <Head title="My Projects" />
            <DashboardPageHeader
                title="My Projects"
                description="My Project created by me"
                buttonText="Add New Project"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {project.data.length > 0 ? (
                        project.data.map((data: Project) => (
                            <tr key={data.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle">{data.name}</td>
                                <td className="p-4 align-middle font-medium">{data.description}</td>
                                <td className="p-4 pr-8 align-middle text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <IconButton label='Edit Project' variant="warning" icon={PencilIcon} onClick={() => router.visit(edit(data.id))} />

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <IconButton label='Delete Project' variant="error" icon={Trash2Icon} />
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Are you sure?</DialogTitle>
                                                    <DialogDescription>
                                                        This action cannot be undone. This will permanently delete the <strong>{data.name}</strong> data.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button variant="outline">Cancel</Button>
                                                    </DialogClose>
                                                    <Button variant="destructive" onClick={() => router.delete(destroy(data.id))}>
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
                        <EmptyTable text='No stacks found.' description='Try adding a new technology stack to get started.' />
                    )}
                </DataTable>
                <Pagination meta={project} />
            </article>
        </section>
    );
}

ProjectList.layout = {
    breadcrumbs: [
        { title: 'My Projects', href: index() },
    ],
};
