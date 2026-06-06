import { Form, Head, router, useForm, usePage } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircleIcon, CheckCircle2Icon, SaveIcon, UserPlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { create, index, store } from '@/routes/contracts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/date-picker';
import { store as storeClient } from '@/routes/clients';
import { CreateContractProps } from '@/types/contract_props';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function CreateContract({ services, clients }: CreateContractProps) {
    const form = useForm({
        contract_name: '',
        client_id: '',
        start_date: undefined as Date | undefined,
        due_date: undefined as Date | undefined,
        description: '',
        service_id: '',
        fee: '',
    })

    const { data, setData, errors, processing } = form
    const { flash } = usePage().props as any;
    const [openDialog, setOpenDialog] = useState<boolean>(false);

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

        setOpenDialog(false);

    }, [flash]);

    const formClient = useForm({
        name: '',
        phone_number: '',
        email: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            start_date: data.start_date ? format(data.start_date, 'yyyy-MM-dd') : null,
            due_date: data.due_date ? format(data.due_date, 'yyyy-MM-dd') : null
        }));
        form.post(store().url);
    };

    const handleClientSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();
        formClient.post(storeClient().url, {
            onSuccess: () => {
                formClient.reset();
                setOpenDialog(false);
            }
        });
    };

    return (
        <section className="p-6 max-w-xl">
            <Head title="Add Contract" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Contract"
                    description="Set up a new agreement and outline its key service details."
                />
            </header>
            <article className="rounded-xl border border-sidebar-border bg-card p-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="contract_name" className="text-sm font-medium">
                                Contract Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                name='contract_name'
                                id="contract_name"
                                value={data.contract_name}
                                onChange={(e) => setData('contract_name', e.target.value)}
                                placeholder="e.g. E-Commerce Bu Sri"
                                required
                                autoFocus
                                className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.contract_name} />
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
                            <Label htmlFor="fee" className="text-sm font-medium">
                                Fee <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                type='text'
                                inputMode='numeric'
                                name='fee'
                                id="fee"
                                value={data.fee ? Number(data.fee).toLocaleString('id-ID') : ''}
                                onChange={(e) => {
                                    const rawValue = e.target.value;
                                    const pureInteger = rawValue.replace(/[^0-9]/g, '');
                                    setData('fee', pureInteger);
                                }}
                                placeholder="e.g. 1.000.000"
                                required
                                className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.fee} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor='start_date' className="flex gap-1">
                                Start Date <span className="text-destructive">*</span>
                            </Label>
                            <DatePicker
                                date={data.start_date}
                                setDate={(date) => setData('start_date', date)}
                                placeholder='Start Date'
                            />
                            <InputError message={errors.start_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor='due_date' className="flex gap-1">
                                Due Date
                            </Label>
                            <DatePicker
                                date={data.due_date}
                                setDate={(date) => setData('due_date', date)}
                                disabled={(date) =>
                                    data.start_date ? date < new Date(data.start_date) : false
                                }
                                placeholder='Due Date'
                            />
                            <InputError message={errors.due_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor='client_id' className="flex gap-1">
                                Client <span className="text-destructive">*</span>
                            </Label>
                            <Select
                                value={data.client_id}
                                onValueChange={(val) => setData('client_id', val)}
                            >
                                <SelectTrigger className="focus-visible:ring-indigo-500/50 w-full">
                                    {data.client_id ? (
                                        <span className="text-sm font-medium text-foreground">
                                            {clients.find(c => c.id.toString() === data.client_id)?.name}
                                        </span>
                                    ) : (
                                        <SelectValue placeholder="Select Client..." />
                                    )}
                                </SelectTrigger>
                                <SelectContent className='max-h-60'>
                                    {clients.map((client) => (
                                        <SelectItem key={client.id} value={client.id.toString()} className="h-auto py-2">
                                            <div className="flex flex-col gap-0.5 items-start">
                                                <span className="nunito-medium text-sm text-foreground">
                                                    {client.name}
                                                </span>
                                                <span className="text-xs text-muted-foreground pointer-events-none block">
                                                    {client.phone_number}
                                                    {client.phone_number && client.email && " | "}
                                                    {client.email}
                                                    {!client.phone_number && !client.email && "No contact info"}
                                                </span>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.service_id} />
                            <div className='flex gap-1 text-sm nunito-regular text-muted-foreground'>
                                <p>Don't see the client?</p>
                                <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                                    <DialogTrigger asChild>
                                        <button type="button" className='text-indigo-600 hover:underline text-sm cursor-pointer'>
                                            Register here
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Register New Client</DialogTitle>
                                            <DialogDescription>
                                                Fill information bellow to add new client.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="name">Client Name  <span className="text-destructive">*</span></Label>
                                                <Input
                                                    className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                                    name='name'
                                                    id="name"
                                                    value={formClient.data.name}
                                                    onChange={e => formClient.setData('name', e.target.value)}
                                                    required
                                                />
                                                <InputError message={formClient.errors.name} />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="phone_number">Phone Number</Label>
                                                <Input
                                                    className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                                    name='phone_number'
                                                    id="phone_number"
                                                    value={formClient.data.phone_number}
                                                    onChange={e => formClient.setData('phone_number', e.target.value)}
                                                />
                                                <InputError message={formClient.errors.phone_number} />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="email">Email</Label>
                                                <Input
                                                    className="focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500"
                                                    name='email'
                                                    type="email"
                                                    id="email"
                                                    value={formClient.data.email}
                                                    onChange={e => formClient.setData('email', e.target.value)}
                                                />
                                                <InputError message={formClient.errors.email} />
                                            </div>
                                            <DialogFooter className="mt-4">
                                                <DialogClose asChild>
                                                    <Button disabled={formClient.processing} type="button" variant="outline" onClick={() => formClient.reset()}>
                                                        Cancel
                                                    </Button>
                                                </DialogClose>
                                                <Button
                                                    type="button"
                                                    onClick={handleClientSubmit}
                                                    disabled={formClient.processing}
                                                    className="cursor-pointer"
                                                >
                                                    {formClient.processing ? <Spinner className="mr-2" /> : <UserPlusIcon className="w-4 h-4 mr-2" />}
                                                    {formClient.processing ? 'Registering...' : 'Register Client'}
                                                </Button>
                                            </DialogFooter>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description" className="text-sm font-medium">
                                Description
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
                            {processing ? 'Saving...' : 'Save Contract'}
                        </Button>
                    </footer>
                </form>
            </article>
        </section>
    );
}

CreateContract.layout = {
    breadcrumbs: [
        { title: 'Contracts', href: index() },
        { title: 'Create', href: create() },
    ],
};