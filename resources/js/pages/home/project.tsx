import HomeLayout from '@/layouts/home/layout'
import EmptyPageState from '../EmptyPageState'
import ProjectCard from '@/components/data/project_card';
import { Project } from '@/types/data/Projects';

const ListProject = ({projects} : {projects : Project[]}) => {

    console.log(projects)
    return (
        <HomeLayout heading="Things I've Built" pageTitle='Projects' description='A showcase of applications and digital solutions built through hands-on development.'>
            {projects.length === 0 && (
                 <EmptyPageState
                    title="No Projects Available"
                    description="Check back later for new updates and digital works."
                />
            )}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                    <ProjectCard id={project.id} title={project.name} description={project.description} attachments={project.attachments} techStacks={project.tech_stacks} key={index} />
                ))}
            </div>
        </HomeLayout>
    )
}

export default ListProject
