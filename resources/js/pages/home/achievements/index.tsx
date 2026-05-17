import HomeLayout from '@/layouts/home/layout'
import EmptyPageState from '@/pages/EmptyPageState'
import { Achievement } from '@/types/data/Achievement'

const index = ({ achievements }: { achievements: Achievement[] }) => {
    return (
        <HomeLayout
            pageTitle='Achievement'
            heading='Honors & Achievements'
            description='A showcase of competitions, certifications, and technical milestones earned through dedication.'
        >
            {achievements.length === 0 && (
                <EmptyPageState
                    title="Coming Soon"
                    description="Updates will be posted soon."
                />
            )}
        </HomeLayout>
    )
}

export default index
