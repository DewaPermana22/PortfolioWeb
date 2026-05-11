import { ExternalLink } from "lucide-react";
import { ProjectCardProps } from "@/types/project_card";
import { TechStackBadge } from "./tech_stack_badge";
import { router } from "@inertiajs/react";
import IconButton from "../ui/icon-button";
import { detail } from "@/routes/projects";
import DOMPurify from "dompurify";

const ProjectCard = (
    {
        id,
        title,
        description,
        attachments,
        techStacks,
    }: ProjectCardProps) => {
    const firstImage = attachments.length > 0 ? attachments[0].attachment : "/placeholder.png";
    const hasSecondImage = attachments.length > 1;
    const secondImage = hasSecondImage ? attachments[1].attachment : firstImage;
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 transition-all duration-300 hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5 dark:hover:shadow-indigo-400/5">
            <div className="relative h-48 w-full overflow-hidden border-b border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-neutral-800">
                <div className={`flex h-full w-[200%] transition-transform duration-500 ease-in-out ${hasSecondImage ? 'group-hover:-translate-x-1/2' : ''}`}>
                    <div className="h-full w-1/2 bg-cover bg-center" style={{ backgroundImage: `url('${firstImage}')` }} />
                    <div className="h-full w-1/2 bg-cover bg-center" style={{ backgroundImage: `url('${secondImage}')` }} />
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-sans text-lg font-semibold text-neutral-900 dark:text-white line-clamp-1">{title}</h3>
                <div
                    dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(description)
                    }}
                    className=" mt-2 prose-img:hidden nunito-regular prose-neutral dark:prose-invert prose prose-sm leading-relaxed
                                prose-p:text-neutral-500 prose-p:dark:text-white/60 line-clamp-2
                                prose-p:m-0 prose-headings:m-0"/>
                <div className="mt-4 pb-2 flex flex-wrap gap-2">
                    {techStacks.slice(0, 3).map((stack) => (
                        <TechStackBadge key={stack.id} name={stack.name} iconUrl={stack.icon} />
                    ))}
                    {techStacks.length > 3 && (
                        <span className="text-xs nunito-regular ml-1">
                            +{techStacks.length - 3} more
                        </span>
                    )}
                </div>
                <div className="mt-auto pt-4 border-t border-neutral-100 dark:border-white/5">
                    <IconButton text="Details" label="View Details" icon={ExternalLink} className="mt-4" onClick={() => router.visit(detail(id))} />
                </div>
            </div>
        </article>
    );
};
export default ProjectCard;
