import HomeLayout from '@/layouts/home/layout'
import EmptyPageState from '@/pages/empty_page_state'
import { Experience } from '@/types/data/Experience'


const index = ({ experiences }: { experiences: Experience[] }) => {
    return (
        <HomeLayout
            pageTitle='Experience'
            heading='Professional Journey'
            description='A timeline of my professional roles, industry experiences, and technical contributions.'
        >
            {experiences.length === 0 && (
                <EmptyPageState
                    title="No Experience Yet"
                    description="Updates will be posted soon."
                />
            )}
        </HomeLayout>
    )
}

export default index
