import { Head, Link, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { SaveIcon, XIcon } from 'lucide-react';
import { index, update } from '@/routes/my_projects';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { Stack } from '@/types/data/Stack';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Project } from '@/types/data/Projects';
import { ProjectAttachment } from '@/types/data/ProjectAttachment';
import { Services } from '@/types/data/Services';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';

type PreviewItem = {
    url: string | null;
    type: string;
    name: string;
    isOld: boolean;
};

export default function EditProject({ tech_stack, project, services }: { tech_stack: Stack[]; project: Project; services: Services[] }) {

    const form = useForm({
        _method: 'PUT',
        name: project.name || '',
        service_id: project.services?.id.toString() || '',
        description: project.description || '',
        tech_stack_ids: project.tech_stacks?.map(s => s.id.toString()) || [] as string[],
        attachment: [] as File[],
        deleted_attachments: [] as string[],
        url: project.url || '',
    });

    const { data, setData, errors, processing } = form;

    const [remainingOldFiles, setRemainingOldFiles] = useState<ProjectAttachment[]>(
        project.attachments || []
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
        form.post(update(project.id).url, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const chosenFiles = Array.from(e.target.files || []);
        if (previews.length + chosenFiles.length > 5) {
            alert(`Maximum 5 files allowed. You can only add ${5 - previews.length} more file(s).`);
            e.target.value = '';
            return;
        }
        setData('attachment', [...data.attachment, ...chosenFiles]);
        e.target.value = '';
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

    const addStack = (value: string) => {
        if (!data.tech_stack_ids.includes(value)) {
            setData('tech_stack_ids', [...data.tech_stack_ids, value]);
        }
    };

    const removeStack = (id: string) => {
        setData('tech_stack_ids', data.tech_stack_ids.filter(i => i !== id));
    };

    return (
        <section className="p-6">
            <Head title={`Edit Project - ${project.name}`} />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Edit Project"
                    description="Update the details and technology stack of your project."
                />
            </header>
            <article className="rounded-xl border border-sidebar-border bg-card p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="flex gap-1">
                                Project Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label className="flex gap-1">
                                Tech Stack <span className="text-destructive">*</span>
                            </Label>
                            <div className="flex flex-wrap gap-2 mb-1">
                                {data.tech_stack_ids.map(id => {
                                    const stack = tech_stack.find(s => s.id.toString() === id);
                                    return (
                                        <Badge key={id} variant="secondary" className="flex items-center gap-1.5 px-2 py-1 bg-indigo-500/10 text-indigo-600 border-indigo-500/20">
                                            <img className="size-4" src={`/storage/stacks/${stack?.icon}`} alt={stack?.name} />
                                            {stack?.name}
                                            <button type="button" onClick={() => removeStack(id)} className="ml-1 hover:text-destructive">
                                                <XIcon className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    );
                                })}
                            </div>
                            <Select onValueChange={addStack}>
                                <SelectTrigger className="focus-visible:ring-indigo-500/50 w-full">
                                    <SelectValue placeholder="Add technologies..." />
                                </SelectTrigger>
                                <SelectContent className="max-h-60">
                                    {tech_stack.map((stack) => (
                                        <SelectItem
                                            key={stack.id}
                                            value={stack.id.toString()}
                                            disabled={data.tech_stack_ids.includes(stack.id.toString())}
                                        >
                                            <div className="flex items-center gap-2">
                                                <img className="size-4" src={`/storage/stacks/${stack?.icon}`} alt={stack.name} />
                                                {stack.name}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.tech_stack_ids} />
                        </div>
                        <div className="grid gap-2">
                            <Label className="flex gap-1">
                                Service Category <span className="text-destructive">*</span>
                            </Label>
                            <Select
                                value={data.service_id}
                                onValueChange={(val) => setData('service_id', val)}
                            >
                                <SelectTrigger className="focus-visible:ring-indigo-500/50 w-full">
                                    <SelectValue placeholder="Select Service..." />
                                </SelectTrigger>
                                <SelectContent className='max-h-60'>
                                    {services.map((service) => (
                                        <SelectItem key={service.id} value={service.id.toString()}>
                                            {service.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.service_id} />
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
                            <Label htmlFor="url" className="flex gap-1">Link (optional)</Label>
                            <Input
                                id="url"
                                value={data.url}
                                onChange={(e) => setData('url', e.target.value)}
                                className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.url} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="attachment" className="flex gap-1">
                                Add More Covers (Max 5 total)
                            </Label>
                            <Input
                                id="attachment"
                                type="file"
                                multiple
                                accept=".png,.jpg,.jpeg"
                                onChange={handleFileChange}
                                disabled={previews.length >= 5}
                                className="cursor-pointer text-sm file:text-indigo-600 file:font-medium file:mr-3"
                            />
                            <InputError message={errors.attachment} />
                            {previews.length > 0 && (
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    {previews.map((preview, idx) => (
                                        <div
                                            key={`${preview.name}-${idx}`}
                                            className="relative group w-full h-24 rounded-lg border border-sidebar-border bg-muted/50 p-2 flex items-center justify-center overflow-hidden"
                                        >
                                            {preview.url ? (
                                                <img
                                                    src={preview.url}
                                                    alt="Preview"
                                                    className="max-w-full max-h-full object-contain"
                                                />
                                            ) : (
                                                <span className="text-xs text-muted-foreground text-center px-1">{preview.name}</span>
                                            )}
                                            {preview.isOld && (
                                                <span className="absolute top-1 left-1 bg-black/50 text-[8px] text-white px-1 rounded">
                                                    Existing
                                                </span>
                                            )}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="icon"
                                                    onClick={() => removeFile(idx, preview.isOld)}
                                                    className="h-7 w-7 rounded-full shadow-lg"
                                                >
                                                    <XIcon className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <p className="text-[10px] text-muted-foreground">{previews.length} / 5 files in total</p>
                        </div>
                    </div>
                    <footer className="flex items-center justify-end gap-3 pt-4 border-t border-sidebar-border/50">
                        <Button variant="outline" asChild>
                            <Link href={index()}>Cancel</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 cursor-pointer hover:bg-indigo-700 text-white min-w-32"
                        >
                            {processing ? <Spinner className="mr-2" /> : <SaveIcon className="w-4 h-4 mr-2" />}
                            Update Project
                        </Button>
                    </footer>
                </form>
            </article>
        </section>
    );
}

EditProject.layout = (page: any) => ({
    breadcrumbs: [
        { title: 'My Projects', href: index() },
        { title: 'Edit', href: '#' },
    ],
    children: page,
});
