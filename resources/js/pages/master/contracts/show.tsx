import DashboardPageHeader from "@/components/data/page-header";
import { Badge } from "@/components/ui/badge";
import IconButton from "@/components/ui/icon-button";
import { formatRupiah, getStatusDetails } from "@/lib/utils";
import { edit, index, destroy } from "@/routes/contracts";
import { ContractDetail } from "@/types/data/Contract";
import { Head, router } from "@inertiajs/react";
import { ArchiveIcon, ArrowLeftIcon, FileCheck2Icon, KanbanSquareIcon, PencilIcon, PencilLineIcon, Trash2Icon } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import PaymentDialog from "@/components/ui/payment-dialog";

export default function ShowContractDetail({ contract }: { contract: ContractDetail }) {
    const status = getStatusDetails(contract.is_completed, contract.due_date);
    return (
        <section className="p-6">
            <Head title={contract.contract_name} />
            <DashboardPageHeader
                icon={ArrowLeftIcon}
                title={`Contract ${contract.contract_name}`}
                description="Overview of your client agreements, project terms, and engagement history."
                buttonText="Back to index"
                buttonRoute={() => router.visit(index(), { replace: true })}
            />
            <div className="mt-6 space-y-6">
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 relative">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-600 font-sans mb-3">
                        About Contract
                    </p>
                    <div className="h-px bg-neutral-100 dark:bg-neutral-800 mb-4" />
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 text-sm pt-1">
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Service Name</span>
                            <span className="text-neutral-700 dark:text-neutral-300 nunito-semibold">
                                {contract.service?.name || '-'}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Fee</span>
                            <span className="text-neutral-700 dark:text-neutral-300 nunito-semibold">
                                {formatRupiah(contract.fee)}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Status</span>
                            <div className="pt-0.5">
                                <Badge
                                    variant="outline"
                                    className={`nunito-medium px-2 h-5 flex items-center justify-center rounded-full border text-[11px] ${status.className}`}
                                >
                                    {status.text}
                                </Badge>
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Start Date</span>
                            <span className="text-neutral-700 dark:text-neutral-300 nunito-medium">
                                {contract.start_date}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Due Date</span>
                            <span className="text-neutral-700 dark:text-neutral-300 nunito-medium">
                                {contract.due_date ? contract.due_date : '-'}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 block nunito-regular">Complete Date</span>
                            <span className="text-neutral-700 dark:text-neutral-300 nunito-medium">
                                {contract.complete_date ? contract.complete_date : '-'}
                            </span>
                        </div>
                    </div>
                    {contract.description && (
                        <div className="mt-4 pt-3 border-t border-dashed border-neutral-100 dark:border-neutral-800">
                            <span className="text-xs text-neutral-400 block nunito-regular mb-1">Description</span>
                            <p className="text-sm text-justify text-neutral-600 dark:text-neutral-400 nunito-medium leading-relaxed">
                                {contract.description}
                            </p>
                        </div>
                    )}
                    {contract.client && (
                        <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-600 font-sans mb-3">
                                Client Details
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="text-xs text-neutral-400 block nunito-regular">Client Name</span>
                                    <span className="text-neutral-700 dark:text-neutral-300 nunito-semibold">{contract.client.name}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-neutral-400 block nunito-regular">Email Address</span>
                                    <span className="text-neutral-600 dark:text-neutral-400 nunito-medium break-all">{contract.client.email || '-'}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-neutral-400 block nunito-regular">Phone Number</span>
                                    <span className="text-neutral-600 dark:text-neutral-400 nunito-medium">{contract.client.phone_number || '-'}</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 justify-end items-stretch sm:items-center mt-6 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                        <Dialog>
                            <DialogTrigger asChild>
                                <IconButton
                                disabled={contract.is_completed}
                                    text="Close Contract"
                                    variant="success"
                                    icon={FileCheck2Icon}
                                />
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Mark As Completed?</DialogTitle>
                                    <DialogDescription>
                                        Are you sure you want to mark this contract as completed? This will update its status and set the completion date to today.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="outline">Cancel</Button>
                                    </DialogClose>
                                    <Button className="bg-green-500 hover:bg-green-600 text-neutral-900 shadow-sm" onClick={() => router.post(`/contracts/${contract.id}/complete`)}>
                                        Yes, Complete
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <IconButton
                            text="Edit"
                            className="text-black"
                            variant="warning"
                            icon={PencilIcon}
                            onClick={() => router.visit(edit(contract.id))}
                        />
                        <Dialog>
                            <DialogTrigger asChild>
                                <IconButton
                                    text="Archive"
                                    variant="error"
                                    icon={ArchiveIcon}
                                />
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Archive "{contract.contract_name}"?</DialogTitle>
                                    <DialogDescription>
                                        This will safely store the contract data away from your current workspace. If needed, you can recover this archive in the settings menu.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="outline">Cancel</Button>
                                    </DialogClose>
                                    <Button onClick={() => router.delete(destroy(contract.id))} className="bg-red-600 hover:bg-red-700 text-white shadow-sm">
                                        Yes, Archive
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <PaymentDialog contract={contract} />
                        <IconButton
                            text="Open Board"
                            variant="outline"
                            icon={KanbanSquareIcon}
                            onClick={() => router.visit(`/master/kanban-board/index`)}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

ShowContractDetail.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index() },
        { title: 'Detail', href: '#' },
    ],
};