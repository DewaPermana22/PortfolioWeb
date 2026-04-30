import { Form, Head, Link, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon, FileTextIcon } from 'lucide-react';
import { index, create, store } from '@/routes/my_projects';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { Stack } from '@/types/data/Stack';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function CreateProject({ tech_stack }: { tech_stack: Stack[] }) {

    const form = useForm({
        name: '',
        description: '',
        tech_stack_ids: [] as string[],
        attachment: null as File | null,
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
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [fileType, setFileType] = useState<string | null>(null);

    useEffect(() => {
        if (!data.attachment) {
            setPreviewUrl(null);
            setFileType(null);
            return;
        }

        const file = data.attachment;
        setFileType(file.type);

        if (file.type.startsWith('image/')) {
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setPreviewUrl(null);
        }
    }, [data.attachment]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('attachment', file);
    };

    const removeFile = () => {
        setData('attachment', null);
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
        <section className="p-6 max-w-xl">
            <Head title="Add New Project" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Project"
                    description="Create a new technology stack for your projects."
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
                            <Label htmlFor="description" className="text-sm font-medium">
                                Description <span className="text-destructive">*</span>
                            </Label>
                            <Textarea
                                name='description'
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Explain the scope and technical details..."
                                required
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
                                Cover or Document (Image/PDF) <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="attachment"
                                name="attachment"
                                type="file"
                                accept=".svg,.png,.jpg,.jpeg,.pdf"
                                onChange={handleFileChange}
                                required={!data.attachment}
                                className="cursor-pointer text-sm file:text-indigo-600 file:font-medium file:mr-3"
                            />
                            <InputError message={errors.attachment} />
                            {data.attachment ? (
                                <div className="mt-4 relative group w-full h-24 rounded-lg border border-sidebar-border bg-muted/50 p-2 flex items-center justify-center overflow-hidden">
                                    {fileType?.includes('pdf') ? (
                                        <div className="flex flex-col items-center gap-1">
                                            <FileTextIcon className="h-8 w-8 text-red-500" />
                                            <a
                                                href={URL.createObjectURL(data.attachment)}
                                                target="_blank"
                                                className="text-[10px] font-bold uppercase text-indigo-600 hover:underline"
                                            >
                                                Preview PDF
                                            </a>
                                        </div>
                                    ) : (
                                        <img src={previewUrl || ''} alt="Preview" className="max-w-full max-h-full object-contain" />
                                    )}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            onClick={removeFile}
                                            className="h-7 w-7 rounded-full shadow-lg"
                                        >
                                            <XIcon className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-4 w-24 h-24 rounded-lg border-2 border-dashed border-sidebar-border bg-muted/30 flex flex-col items-center justify-center gap-1 text-muted-foreground text-[10px]">
                                    <ImageIcon className="h-8 w-8 opacity-40" />
                                    <span>No preview</span>
                                </div>
                            )}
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