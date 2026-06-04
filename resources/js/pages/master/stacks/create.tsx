import { Form, Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon } from 'lucide-react';
import { index, create, store } from '@/routes/stacks';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function CreateStack() {

    const form = useForm({
        name: '',
        icon: null as File | null,
    });

    const { data, setData, errors } = form;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!data.icon) {
            setPreviewUrl(null);
            return;
        }
        const objectUrl = URL.createObjectURL(data.icon);
        setPreviewUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [data.icon]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('icon', file);
    };

    const removeIcon = () => {
        setData('icon', null);
        const fileInput = document.getElementById('icon') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    };

    return (
        <section className="p-6 max-w-xl">
            <Head title="Add Stack" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Stack"
                    description="Create a new technology stack for your projects."
                />
            </header>
            <article className="rounded-xl border border-sidebar-border bg-card p-6">
                <Form {...store.form()} className="flex flex-col gap-6">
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
                                    {processing ? 'Saving...' : 'Save Stack'}
                                </Button>
                            </footer>
                        </>
                    )}
                </Form>
            </article>
        </section>
    );
}

CreateStack.layout = {
    breadcrumbs: [
        { title: 'Stacks', href: index() },
        { title: 'Create', href: create() },
    ],
};
