import { Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon, FileTextIcon } from 'lucide-react';
import { index, create, store } from '@/routes/my-projects';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { CreateProjectProps } from '@/types/data/custom-dashboard/dashboard';

export default function CreateProject({ tech_stack, services }: CreateProjectProps) {
    const form = useForm({
        name: '',
        service_id: '',
        description: '',
        tech_stack_ids: [] as string[],
        attachment: [] as File[],
        url: ''
    });

    // Pakai logika custom
    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(store().url, {
            forceFormData: true
        })
    }

    const { data, setData, errors, processing } = form;
    const [previews, setPreviews] = useState<{ url: string | null, type: string, name: string }[]>([]);

    useEffect(() => {
        if (data.attachment.length === 0) {
            setPreviews([]);
            return;
        }

        const newPreviews = data.attachment.map(file => {
            return {
                url: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
                type: file.type,
                name: file.name
            };
        });

        setPreviews(newPreviews);

        // Cleanup memory
        return () => {
            newPreviews.forEach(p => {
                if (p.url) URL.revokeObjectURL(p.url);
            });
        };
    }, [data.attachment]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const chosenFiles = Array.from(e.target.files || []);
        if (data.attachment.length + chosenFiles.length > 5) {
            alert("Maximum 5 files allowed");
            return;
        }
        setData('attachment', [...data.attachment, ...chosenFiles]);
    };

    const removeFile = (index: number) => {
        const updatedFiles = data.attachment.filter((_, i) => i !== index);
        setData('attachment', updatedFiles);
        const fileInput = document.getElementById('attachment') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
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
            <Head title="Add New Project" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Project"
                    description="Create a new technology stack for your projects."
                />
            </header>
            <article className="rounded-xl w-full border border-sidebar-border bg-card p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="flex gap-1">
                                Project Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g. Portfolio Website"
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
                                            <img className='size-4' src={`/storage/stacks/${stack?.icon}`} />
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
                                <SelectContent className='max-h-60'>
                                    {tech_stack.map((stack) => (
                                        <SelectItem
                                            key={stack.id}
                                            value={stack.id.toString()}
                                            disabled={data.tech_stack_ids.includes(stack.id.toString())}
                                        >
                                            <div className="flex items-center gap-2">
                                                <img className='size-4' src={`/storage/stacks/${stack?.icon}`} />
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
                                name="url"
                                value={data.url}
                                onChange={(e) => setData('url', e.target.value)}
                                className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.url} />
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
                                required={data.attachment.length === 0}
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
                                                    onClick={() => removeFile(index)}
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
                            {processing ? 'Saving...' : 'Save Project'}
                        </Button>
                    </footer>
                </form>
            </article>
        </section>
    );
}

CreateProject.layout = {
    breadcrumbs: [
        { title: 'My Projects', href: index() },
        { title: 'Create', href: create() },
    ],
};
