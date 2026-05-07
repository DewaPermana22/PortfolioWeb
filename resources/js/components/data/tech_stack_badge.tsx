import { TechStackBadgeProps } from "@/types/tech_stack_badge";
import { Badge } from "../ui/badge";

export function TechStackBadge({name, iconUrl} : TechStackBadgeProps) {
    return (
        <div className="flex flex-wrap gap-2 items-center">
                <Badge
                    variant="secondary"
                    className="flex items-center nunito-medium gap-1.5 px-2 py-1 bg-indigo-500/10 text-indigo-600 dark:text-white border-indigo-500/20"
                >
                    <img
                        className='size-4'
                        src={`/storage/stacks/${iconUrl}`}
                        alt=""
                    />
                    {name}
                </Badge>
        </div>
    )
}