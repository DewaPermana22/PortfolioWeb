import DashboardPageHeader from '@/components/ui/data/page-header';
import { index } from '@/routes/projects';
import { Head, router } from '@inertiajs/react';

const MyProjectList = () => {
    const tableHeaders = ['Name', 'Description', 'Actions'];

    return (
        <section className='p-6'>
            <Head title='My Projects' />
            <DashboardPageHeader
                title='My Projects'
                description='List of projects you have created.'
                buttonText='Add New Project'
                buttonRoute={() => router.visit(index())}
            />
        </section>
    )
}

export default MyProjectList


MyProjectList.layout = {
    breadcrumbs: [
        { title: 'My Projects', href: index() },
    ],
};