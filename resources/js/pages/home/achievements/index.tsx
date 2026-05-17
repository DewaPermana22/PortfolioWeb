import HomeLayout from '@/layouts/home/layout'
import EmptyPageState from '@/pages/empty_page_state'
import { Achievement } from '@/types/data/Achievement'

const index = ({ achievements }: { achievements: Achievement[] }) => {
    return (
        <HomeLayout
            pageTitle='Honor & Awards'
            heading='Honors & Awards'
            description='A showcase of competitions, certifications, and technical milestones earned through dedication.'
        >
            {achievements.length === 0 && (
                <EmptyPageState
                    title="No Achievement Yet"
                    description="Updates will be posted soon."
                />
            )}
        </HomeLayout>
    )
}

export default index
