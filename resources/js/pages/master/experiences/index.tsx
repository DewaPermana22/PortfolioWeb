import { Button } from "@/components/ui/button";
import DataTable from "@/components/data/data-table";
import { EmptyDashboardState } from "@/components/data/empty-state-table";
import DashboardPageHeader from "@/components/data/page-header";
import Pagination from "@/components/data/pagination";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { Head, router, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { Experience, ExperienceResponse } from "@/types/data/Experience";
import { create, destroy, edit, index, show } from "@/routes/work-experiences";

export default function ExperienceList({ experience }: { experience: ExperienceResponse }) {
    const tableHeaders = ['Cover', 'Position', 'Company', 'Location', 'Job Type', 'Work Type', 'Action'];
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
            <Head title="Experiences" />
            <DashboardPageHeader
                title="Work Experience"
                description="A collection of software solutions and digital experiments."
                buttonText="Add Work Experience"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {experience.data.length > 0 ? (
                        experience.data.map((data) => (
                            <tr key={data.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle">
                                    {data.attachments.length > 0 && (
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded bg-muted flex items-center justify-center overflow-hidden border border-sidebar-border/50">
                                            <img
                                                src={data.attachments[0].attachment}
                                                alt={data.job_position}
                                                className="size-full object-cover p-1"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    )}
                                </td>
                                <td className="p-4 align-middle">{data.job_position}</td>
                                <td className="p-4 align-middle">{data.company_name}</td>
                                <td className="p-4 align-middle">{data.company_location}</td>
                                <td className="p-4 align-middle capitalize">{data.job_type}</td>
                                <td className="p-4 align-middle capitalize">{data.work_type}</td>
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
                                                        This action cannot be undone. This will permanently delete the <strong>{data.job_position}</strong> data.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button variant="outline">Cancel</Button>
                                                    </DialogClose>
                                                    <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm" onClick={() => router.delete(destroy(data.id))}>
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
                                <EmptyDashboardState title='No Experiences found.' description='Try adding a new experience to get started.' />
                            </td>
                        </tr>
                    )}
                </DataTable>
                <Pagination meta={experience} />
            </article>
        </section>
    );
}

ExperienceList.layout = {
    breadcrumbs: [
        { title: 'Experiences', href: index() },
    ],
};
