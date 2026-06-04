import { Head, useForm, usePage } from "@inertiajs/react";
import { AlertCircleIcon, CheckCircle2Icon, FileTextIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Resume } from "@/types/data/Resume";
import Heading from "@/components/heading";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { store } from "@/routes/resumes";

export default function ResumeSettings({ resumes }: { resumes: Resume }) {
    const { flash } = usePage().props as any;

    const form = useForm({
        name: '',
        version: '',
        attachment: null as File | null,
    });

    const { data, setData, errors, processing } = form;
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (flash.success) {
            toast.success("Success!", {
                description: flash.success,
                icon: <CheckCircle2Icon />,
            });
            flash.success = null;
        }

        if (flash.error) {
            toast.error("An error occurred!", {
                description: flash.error,
                icon: <AlertCircleIcon />,
            });
        }
    }, [flash]);



    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(store().url, {
            forceFormData: true,
            onSuccess: () => {
                setOpen(false);
                form.reset();
            },
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('attachment', file);
    };

    const selectVersion = (value: string) => {
        setData('version', value);
    };

    return (
        <>
            <Head title="Resumes" />

            <h1 className="sr-only">Resumes</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Resumes"
                    description="Manage your uploaded resumes."
                />

                {resumes ? (
                    <div
                        className='group flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5'
                    >
                        <div
                            className='p-2.5 rounded-lg transition-colors duration-200 bg-neutral-50 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                        >
                            <FileTextIcon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 text-left">
                            <h4 className='text-sm nunito-semibold transition-colors duration-200 text-neutral-900 dark:text-white'>
                                {resumes.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                                <p className="nunito-regular text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
                                    uploaded on {new Date(resumes.created_at).toLocaleDateString()}
                                </p>
                                <span className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400 border border-green-200/40 dark:border-green-500/20">
                                    {resumes.version === 'id' ? 'Indonesia Version' : 'English Version'}
                                </span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p className="nunito-regular text-sm text-neutral-500 dark:text-neutral-400">
                        You haven't uploaded a resume yet. Click the button below to upload your resume.
                    </p>
                )}

                <div className="flex justify-end">
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="cursor-pointer">
                                Upload New Resume
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-106.25">
                            <DialogHeader>
                                <DialogTitle>Upload Resume</DialogTitle>
                                <DialogDescription>
                                    Add your personal details and upload the resume file here.
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={onSubmit} className="space-y-6">
                                <div className="grid gap-4 py-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            autoFocus
                                            className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                                            id="name"
                                            name="name"
                                            placeholder="e.g. CV John Doe"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                        />
                                        {errors.name && (
                                            <span className="text-xs text-red-500">
                                                {errors.name}
                                            </span>
                                        )}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="version">Version Language</Label>
                                        <Select value={data.version} onValueChange={selectVersion}>
                                            <SelectTrigger
                                                className="focus-visible:ring-indigo-500/50 w-full"
                                                id="version"
                                            >
                                                <SelectValue placeholder="Select version" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="id">
                                                    Indonesia Version
                                                </SelectItem>
                                                <SelectItem value="eng">
                                                    English Version
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.version && (
                                            <span className="text-xs text-red-500">
                                                {errors.version}
                                            </span>
                                        )}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="attachment">
                                            Resume File (PDF)
                                        </Label>
                                        <Input
                                            className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                                            id="attachment"
                                            type="file"
                                            accept=".pdf"
                                            onChange={handleFileChange}
                                        />
                                        {errors.attachment && (
                                            <span className="text-xs text-red-500">
                                                {errors.attachment}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <DialogFooter className="gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setOpen(false)}
                                        type="button"
                                    >
                                        Cancel
                                    </Button>

                                    <Button
                                        size="sm"
                                        type="submit"
                                        disabled={processing}
                                    >
                                        {processing ? 'Saving...' : 'Save'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </>
    );
}

ResumeSettings.layout = {
    breadcrumbs: [
        {
            title: 'Resume settings',
            href: '#',
        },
    ],
};