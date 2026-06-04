import { Form, Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { SaveIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { create, index, store } from '@/routes/services';

export default function CreateServices() {
    const form = useForm({
        icon: '',
        name: '',
        description: '',
    })

    const { data, setData, errors } = form

    return (
        <section className="p-6 max-w-xl">
            <Head title="Add Service" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Service"
                    description="Define the title and provide a comprehensive description of the service's value."
                />
            </header>
            <article className="rounded-xl border border-sidebar-border bg-card p-6">
                <Form {...store.form()} className="flex flex-col gap-6">
                    {({ processing }) => (
                        <>
                            <div className="grid gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="icon" className="text-sm font-medium">
                                        Icon Name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        name='icon'
                                        id="icon"
                                        value={data.icon}
                                        onChange={(e) => setData('icon', e.target.value)}
                                        placeholder="e.g. UsersIcon"
                                        required
                                        autoFocus
                                        className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                    />
                                    <InputError message={errors.icon} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="text-sm font-medium">
                                        Service Name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        name='name'
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="e.g. Web Development"
                                        required
                                        className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                    />
                                    <InputError message={errors.name} />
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
                                        placeholder="Explain the scope and technical details of this service..."
                                        required
                                    />
                                    <InputError message={errors.description} />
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
                                    {processing ? 'Saving...' : 'Save Service'}
                                </Button>
                            </footer>
                        </>
                    )}
                </Form>
            </article>
        </section>
    );
}

CreateServices.layout = {
    breadcrumbs: [
        { title: 'Services', href: index() },
        { title: 'Create', href: create() },
    ],
};