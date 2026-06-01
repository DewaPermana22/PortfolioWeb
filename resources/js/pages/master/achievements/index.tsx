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
import { Achievement, AchievementResponse } from "@/types/data/Achievement";
import { create, destroy, edit, index, show } from "@/routes/achievements";

export default function AchievementList({ achievement }: { achievement: AchievementResponse }) {
    const tableHeaders = ['Cover', 'Name', 'Issued Date', 'Issued By', 'Action'];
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
            <Head title="Achievements" />
            <DashboardPageHeader
                title="My Achievements"
                description="A collection of accomplishments and milestones."
                buttonText="Add Achievement"
                buttonRoute={() => router.visit(create())}
            />
            <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
                <DataTable headers={tableHeaders}>
                    {achievement.data.length > 0 ? (
                        achievement.data.map((data: Achievement) => (
                            <tr key={data.id} className="hover:bg-muted/50 transition-colors">
                                <td className="p-4 align-middle">
                                    {data.attachments.length > 0 && (
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded bg-muted flex items-center justify-center overflow-hidden border border-sidebar-border/50">
                                            <img
                                                src={data.attachments[0].attachment}
                                                alt={data.name}
                                                className="size-full object-cover p-1"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    )}
                                </td>
                                <td className="p-4 truncate align-middle">{data.name}</td>
                                <td className="p-4 truncate align-middle">{data.issued_date.toString()}</td>
                                <td className="p-4 truncate align-middle">{data.issued_by}</td>
                                <td className="p-4 pr-8 align-middle text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <IconButton label='View Achievement' variant="indigo" icon={EyeIcon} onClick={() => router.visit(show(data.id))} />
                                        <IconButton label='Edit Achievement' variant="warning" icon={PencilIcon} onClick={() => router.visit(edit(data.id))} />

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <IconButton label='Delete Achievement' variant="error" icon={Trash2Icon} />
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
                                <EmptyDashboardState title='No Achievements found.' description='Try adding a new achievement to get started.' />
                            </td>
                        </tr>
                    )}
                </DataTable>
                <Pagination meta={achievement} />
            </article>
        </section>
    );
}

AchievementList.layout = {
    breadcrumbs: [
        { title: 'My Achievements', href: index() },
    ],
};
