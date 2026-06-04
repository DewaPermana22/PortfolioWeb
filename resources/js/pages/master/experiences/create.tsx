import { Head, router, useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { ImageIcon, SaveIcon, XIcon, FileTextIcon } from 'lucide-react';
import { index, create, store } from '@/routes/work-experiences';
import { Button } from '@/components/ui/button';
import React, { useEffect, useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { DatePicker } from '@/components/date-picker';
import { EnumTypes } from '@/types/data/Experience';
import { Checkbox } from '@/components/ui/checkbox';
import { format } from 'date-fns';

export default function CreateWorkExperience({ job_types, work_types }: { job_types: EnumTypes[], work_types: EnumTypes[] }) {
    const form = useForm({
        job_position: '',
        company_name: '',
        company_location: '',
        job_type: '',
        work_type: '',
        description: '',
        start_date: undefined as Date | undefined,
        end_date: undefined as Date | undefined,
        attachment: [] as File[],
    });

    // Pakai logika custom
    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            start_date: data.start_date ? format(data.start_date, 'yyyy-MM-dd') : null,
            end_date: data.end_date ? format(data.end_date, 'yyyy-MM-dd') : null
        }));
        form.post(store().url, {
            forceFormData: true
        })
    }

    const { data, setData, errors, processing } = form;
    const [previews, setPreviews] = useState<{ url: string | null, type: string, name: string }[]>([]);
    const [isCurrentPosition, setIsCurrentPosition] = useState<boolean>(false);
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

    return (
        <section className="p-6">
            <Head title="Add Work Experience" />
            <header className="flex flex-col gap-4 mb-6">
                <Heading
                    title="Add New Work Experience"
                    description="Add details about your past or current professional roles and achievements."
                />
            </header>
            <article className="rounded-xl w-full border border-sidebar-border bg-card p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="job_position" className="flex gap-1">
                                Job Position <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="job_position"
                                name="job_position"
                                value={data.job_position}
                                onChange={(e) => setData('job_position', e.target.value)}
                                placeholder="e.g. Mobile Developer"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.job_position} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="company_name" className="flex gap-1">
                                Company Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="company_name"
                                name="company_name"
                                value={data.company_name}
                                onChange={(e) => setData('company_name', e.target.value)}
                                placeholder="e.g. PT. XYZ"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.job_position} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="company_location" className="flex gap-1">
                                Company Location <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="company_location"
                                name="company_location"
                                value={data.company_location}
                                onChange={(e) => setData('company_location', e.target.value)}
                                placeholder="e.g. Surabaya, East Java"
                                required
                                className="focus-visible:ring-indigo-500/50 text-sm focus-visible:border-indigo-500"
                            />
                            <InputError message={errors.job_position} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor='job_type' className="flex gap-1">
                                Job Type <span className="text-destructive">*</span>
                            </Label>
                            <Select onValueChange={(val) => setData('job_type', val)}>
                                <SelectTrigger className="focus-visible:ring-indigo-500/50 w-full">
                                    <SelectValue placeholder="Select Job Type..." />
                                </SelectTrigger>
                                <SelectContent className='max-h-60'>
                                    {job_types.map((jt) => (
                                        <SelectItem
                                            key={jt.value}
                                            value={jt.value?.toString()}
                                        // disabled={data.tech_stack_ids.includes(stack.id.toString())}
                                        >
                                            {jt.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.job_type} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor='work_type' className="flex gap-1">
                                Work Type <span className="text-destructive">*</span>
                            </Label>
                            <Select
                                value={data.work_type}
                                onValueChange={(val) => setData('work_type', val)}
                            >
                                <SelectTrigger className="focus-visible:ring-indigo-500/50 w-full">
                                    <SelectValue placeholder="Select Work Type..." />
                                </SelectTrigger>
                                <SelectContent className='max-h-60'>
                                    {work_types.map((wt) => (
                                        <SelectItem key={wt.value} value={wt.value?.toString()}>
                                            {wt.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.work_type} />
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
                            <Label htmlFor='end_date' className="flex gap-1">
                                End Date
                            </Label>
                            {!isCurrentPosition && (
                                <DatePicker
                                    date={data.end_date}
                                    setDate={(date) => setData('end_date', date)}
                                    placeholder='End Date'
                                />
                            )}
                            <div className="flex items-center space-x-2 mb-2">
                                <Checkbox
                                    className='cursor-pointer'
                                    checked={isCurrentPosition}
                                    onCheckedChange={() => {
                                        setIsCurrentPosition(!isCurrentPosition)
                                    }}
                                />
                                <Label htmlFor='end_date' className="flex gap-1">
                                    I currently work here
                                </Label>
                            </div>

                            <InputError message={errors.end_date} />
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
                            {processing ? 'Saving...' : 'Save Experience'}
                        </Button>
                    </footer>
                </form>
            </article>
        </section>
    );
}

CreateWorkExperience.layout = {
    breadcrumbs: [
        { title: 'Experiences', href: index() },
        { title: 'Create', href: create() },
    ],
};
