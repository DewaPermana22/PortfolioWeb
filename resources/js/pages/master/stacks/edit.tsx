import { Form, Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon } from 'lucide-react';
import { index } from '@/routes/stacks';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { Stack } from '@/types/data/Stack';
import stack from '.';
import { toast } from 'sonner';

export default function EditStack({ stack }: { stack: Stack }) {
    const form = useForm({
        name: stack.name,
        icon: null as File | null,
    });

    const { data, setData, errors } = form;

    useEffect(() => {
        const errorKeys = Object.keys(errors);
        if (errorKeys.length > 0) {
            const firstError = errors[errorKeys[0] as keyof typeof errors];
            toast.error(firstError);
        }
    }, [errors]);

    const [previewUrl, setPreviewUrl] = useState<string | null>(`/storage/stacks/${stack.icon}`);

    useEffect(() => {
        if (data.icon) {
            const objectUrl = URL.createObjectURL(data.icon);
            setPreviewUrl(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setPreviewUrl(`/storage/stacks/${stack.icon}`);
        }
    }, [data.icon, stack.icon]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;

        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error("Maximum size is 2MB!");
                e.target.value = '';
                return;
            }
        }

        setData('icon', file);
    };

    const removeIcon = () => {
        setData('icon', null);
        const fileInput = document.getElementById('icon') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    }

    function updateRoute(id: number) {
        return `/stacks/${id}`;
    }

    return (
        <section className="p-6 max-w-xl">
            <Head title="Edit Stack" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Edit Stack"
                    description="Update the details of your technology stack."
                />
            </header>
            <article className="rounded-xl border border-sidebar-border bg-card p-6">
                <Form
                    action={updateRoute(stack.id)}
                    method="PUT"
                    className="flex flex-col gap-6"
                >
                    {({ processing }) => (
                        <>
                            <div className="grid gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="flex gap-1">
                                        Name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="e.g. Laravel, React, Tailwind"
                                        required
                                        autoFocus
                                        className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="icon" className="flex gap-1">
                                        Icon <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="icon"
                                        name="icon"
                                        type="file"
                                        accept=".svg,.png,.jpg,.jpeg"
                                        onChange={handleFileChange}
                                        required={!previewUrl}
                                        className="cursor-pointer file:text-indigo-600 file:font-medium file:mr-3"
                                    />
                                    <InputError message={errors.icon} />
                                    {previewUrl ? (
                                        <div className="mt-4 relative group w-24 h-24 rounded-lg border border-sidebar-border bg-muted/50 p-2 flex items-center justify-center overflow-hidden">
                                            <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="icon"
                                                    onClick={removeIcon}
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
                        </>
                    )}
                </Form>
            </article>
        </section>
    );
}

EditStack.layout = () => {
    return {
        breadcrumbs: [
            { title: 'Stacks', href: index() },
            { title: 'Edit Stack', href: '#' },
        ],
    };
};