import { Button } from "@/components/ui/button";
import DataTable from "@/components/data/data-table";
import EmptyTable from "@/components/data/empty-state-table";
import DashboardPageHeader from "@/components/data/page-header";
import Pagination from "@/components/data/pagination";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { create, destroy, edit, index, show } from "@/routes/my_projects";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { Project, ProjectResponse } from "@/types/data/Projects";
import { Badge } from "@/components/ui/badge";

export default function ProjectList({ project }: { project: ProjectResponse }) {
    const tableHeaders = ['Cover', 'Name', 'URL', 'Tech Stack', 'Action'];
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
            <Head title="My Projects" />
            <DashboardPageHeader
                title="Project Showcase"
                description="A collection of software solutions and digital experiments."
                buttonText="Add New Project"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {project.data.length > 0 ? (
                        project.data.map((data: Project) => (
                            <tr key={data.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle">
                                    {data.attachments.length > 0 && (
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded bg-muted flex items-center justify-center overflow-hidden border border-sidebar-border/50">
                                            <img
                                                src={`/storage/projects/${data.attachments[0].attachment}`}
                                                alt={data.name}
                                                className="size-full object-cover p-1"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    )}
                                </td>
                                <td className="p-4 align-middle">{data.name}</td>
                                <td className="p-4 align-middle font-medium">
                                    {(() => {
                                        try {
                                            new URL(data.url);
                                            return (
                                                <a
                                                    href={data.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="underline text-sm hover:text-indigo-600  cursor-pointer"
                                                >
                                                    Go to Link
                                                </a>
                                            );
                                        } catch {
                                            return (
                                                <span className="text-sm line-through text-red-500">
                                                    Invalid Link
                                                </span>
                                            );
                                        }
                                    })()}
                                </td>
                                <td className="p-4 align-middle font-medium">
                                    <div className="flex flex-wrap gap-2 items-center">
                                        {data.tech_stacks.slice(0, 2).map((stack, id) => (
                                            <Badge
                                                key={id}
                                                variant="secondary"
                                                className="flex items-center gap-1.5 px-2 py-1 bg-indigo-500/10 text-indigo-600 border-indigo-500/20"
                                            >
                                                <img
                                                    className='size-4'
                                                    src={`/storage/stacks/${stack?.icon}`}
                                                    alt=""
                                                />
                                                {stack?.name}
                                            </Badge>
                                        ))}
                                        {data.tech_stacks.length > 2 && (
                                            <span className="text-xs font-semibold text-gray-500 ml-1">
                                                +{data.tech_stacks.length - 2} more
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="p-4 pr-8 align-middle text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <IconButton label='View Project' variant="indigo" icon={EyeIcon} onClick={() => router.visit(show(data.id))} />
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
