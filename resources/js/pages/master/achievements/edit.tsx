import { Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon, FileTextIcon, } from 'lucide-react';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { DatePicker } from '@/components/date-picker';
import { Achievement } from '@/types/data/Achievement';
import { AchievementAttachment } from '@/types/data/AchivementAttachment';
import { index, update } from '@/routes/achievements';
import { format } from 'date-fns';
import { PreviewItem } from '@/types/data/custom-dashboard/dashboard';

export default function EditAchievement({ achievement }: { achievement: Achievement }) {
    const form = useForm({
        _method: 'PUT',
        name: achievement.name,
        icon: achievement.icon || '',
        description: achievement.description || '',
        issued_date: achievement.issued_date ? new Date(achievement.issued_date) : undefined,
        issued_by: achievement.issued_by,
        attachment: [] as File[],
        deleted_attachments: [] as string[],
    });

    const { data, setData, errors, processing } = form;


    // Custom Logika
    const [remainingOldFiles, setRemainingOldFiles] = useState<AchievementAttachment[]>(
        achievement.attachments || []
    );

    const [previews, setPreviews] = useState<PreviewItem[]>([]);

    useEffect(() => {
        const oldPreviews: PreviewItem[] = remainingOldFiles.map(item => ({
            url: item.attachment,
            type: 'image/jpeg',
            name: item.attachment,
            isOld: true,
        }));

        const newFilesPreviews: PreviewItem[] = data.attachment.map(file => ({
            url: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
            type: file.type,
            name: file.name,
            isOld: false,
        }));

        setPreviews([...oldPreviews, ...newFilesPreviews]);

        return () => {
            newFilesPreviews.forEach(p => {
                if (p.url) URL.revokeObjectURL(p.url);
            });
        };
    }, [data.attachment, remainingOldFiles]);

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            issued_date: data.issued_date ? format(data.issued_date, 'yyyy-MM-dd') : null
        }));
        form.post(update(achievement.id).url, {
            forceFormData: true,
            preserveScroll: true,
        });
    };


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const chosenFiles = Array.from(e.target.files || []);
        if (data.attachment.length + chosenFiles.length > 5) {
            alert("Maximum 5 files allowed");
            return;
        }
        setData('attachment', [...data.attachment, ...chosenFiles]);
    };

    const removeFile = (idx: number, isOld: boolean) => {
        if (isOld) {
            const fileName = previews[idx].name;
            setData('deleted_attachments', [...data.deleted_attachments, fileName]);
            setRemainingOldFiles(prev => prev.filter(f => f.attachment !== fileName));
        } else {
            const actualIndex = idx - remainingOldFiles.length;
            setData('attachment', data.attachment.filter((_, i) => i !== actualIndex));
        }
    };

    return (
        <section className="p-6">
            <Head title="Edit Achievement" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Edit Achievement"
                    description="Update the details of your achievement."
                />
            </header>
            <article className="rounded-xl w-full border border-sidebar-border bg-card p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="flex gap-1">
                                Achievement Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g. 1st Place Hackathon XYZ"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="icon" className="flex gap-1">
                                Icon Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="icon"
                                name="icon"
                                value={data.icon}
                                onChange={(e) => setData('icon', e.target.value)}
                                placeholder="e.g. AwardIcon"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.icon} />
                        </div>
                        <div className="grid gap-2">
                            <Label className="flex gap-1">
                                Issued Date <span className="text-destructive">*</span>
                            </Label>
                            <DatePicker
                                date={data.issued_date}
                                setDate={(date) => setData('issued_date', date)}
                                placeholder='Select Issued Date'
                            />
                            <InputError message={errors.issued_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="issued_by" className="flex gap-1">
                                Issued By <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="issued_by"
                                name="issued_by"
                                value={data.issued_by}
                                onChange={(e) => setData('issued_by', e.target.value)}
                                placeholder="e.g. University of ABC"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.issued_by} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description" className="text-sm font-medium">
                                Description <span className="text-destructive">*</span>
                            </Label>
                            <SimpleEditor
                                classNames='border border-input !w-full rounded-md border border-input bg-transparent  text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-none'
                                contentClassNames='!nunito-medium p-5'
                                content={data.description}
                                onUpdate={(html: string) => setData('description', html)}
                            />
                            <InputError message={errors.description} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="attachment" className="flex gap-1">
                                Cover (Max 5) <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="attachment"
                                name="attachment"
                                type="file"
                                multiple
                                accept=".png,.jpg,.jpeg"
                                onChange={handleFileChange}
                                required={data.attachment.length === 0 && remainingOldFiles.length === 0}
                                disabled={data.attachment.length >= 5}
                                className="cursor-pointer text-sm file:text-indigo-600 file:font-medium file:mr-3"
                            />
                            <InputError message={errors.attachment} />
                            <div className="mt-4 grid grid-cols-2 gap-3">
                                {previews.length > 0 ? (
                                    previews.map((preview, index) => (
                                        <div key={index} className="relative group w-full h-24 rounded-lg border border-sidebar-border bg-muted/50 p-2 flex items-center justify-center overflow-hidden">
                                            {preview.type.includes('pdf') ? (
                                                <div className="flex flex-col items-center gap-1">
                                                    <FileTextIcon className="h-7 w-7 text-red-500" />
                                                    <span className="text-[9px] truncate max-w-full px-2 text-center">{preview.name}</span>
                                                </div>
                                            ) : (
                                                <img src={preview.url || ''} alt="Preview" className="max-w-full max-h-full object-contain" />
                                            )}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="icon"
                                                    onClick={() => removeFile(index, preview.isOld)}
                                                    className="h-7 w-7 rounded-full shadow-lg"
                                                >
                                                    <XIcon className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="w-24 h-24 rounded-lg border-2 border-dashed border-sidebar-border bg-muted/30 flex flex-col items-center justify-center gap-1 text-muted-foreground text-[10px]">
                                        <ImageIcon className="h-8 w-8 opacity-40" />
                                        <span>No previews</span>
                                    </div>
                                )}
                            </div>
                            <p className="text-[10px] text-muted-foreground">{data.attachment.length} / 5 files</p>
                        </div>
                    </div>
                    <footer className="flex items-center justify-end gap-3 pt-4 border-t border-sidebar-border/50">
                        <Button
                            disabled={processing}
                            onClick={() => router.visit(index(), { replace: true })}
                            variant="outline">
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer"
                        >
                            {processing ? <Spinner className="mr-2" /> : <SaveIcon className="w-4 h-4 mr-2" />}
                            {processing ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </footer>
                </form>
            </article>
        </section>
    );
}

EditAchievement.layout = {
    breadcrumbs: [
        { title: 'My Achievements', href: index() },
        { title: 'Edit', href: "#" },
    ],
};
