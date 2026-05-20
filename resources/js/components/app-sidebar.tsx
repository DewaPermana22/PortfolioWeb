import { Link } from '@inertiajs/react';
import { BriefcaseIcon, ChevronRight, HandshakeIcon, LayoutGrid, MonitorCog, TrophyIcon, WrenchIcon } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { index as stackList } from '@/routes/stacks';
import { index as ProjectList } from '@/routes/my-projects';
import { index as servicesList } from '@/routes/services';
import { index as AchivementsList } from '@/routes/achievements';
import { index as WorkExperiences } from '@/routes/work-experiences';
import { index as Contracts } from '@/routes/contracts';
import { index as dashboard } from '@/routes/dashboard';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const MasterData: NavItem[] = [
    {
        title: 'My Projects',
        href: ProjectList(),
        icon: LayoutGrid,
    },
    {
        title: 'Stacks',
        href: stackList(),
        icon: MonitorCog,
    },
    {
        title: 'My Services',
        href: servicesList(),
        icon: WrenchIcon,
    },
    {
        title: 'Achievements',
        href: AchivementsList(),
        icon: TrophyIcon,
    },
    {
        title: 'Experiences',
        href: WorkExperiences(),
        icon: HandshakeIcon,
    },
];

const WorkSpace: NavItem[] = [
    {
        title: 'Contracts',
        href: Contracts(),
        icon: BriefcaseIcon,
    },
]

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <NavMain label="Application" items={mainNavItems} />
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarMenu>
                        <Collapsible asChild defaultOpen className="group/collapsible">
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton tooltip="Master Data">
                                        <SidebarGroupLabel>Master Data</SidebarGroupLabel>
                                        <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarGroupContent>
                                        <NavMain className='gap-2' items={MasterData} />
                                    </SidebarGroupContent>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>
                    </SidebarMenu>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarMenu>
                        <Collapsible asChild defaultOpen className="group/collapsible">
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton tooltip="Work Space">
                                        <SidebarGroupLabel>Work Space</SidebarGroupLabel>
                                        <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarGroupContent>
                                        <NavMain className='gap-2' items={WorkSpace} />
                                    </SidebarGroupContent>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
