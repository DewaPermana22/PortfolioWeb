import * as Icons from 'lucide-react';
import HomeLayout from '@/layouts/home/layout';
import ServiceCard from '@/components/data/services_card';

const ListOfServices = ({ list_services }: { list_services: any[] }) => {
    return (
        <HomeLayout heading='Everything I can do' pageTitle='Services' description='A collection of skills I use to craft digital works.'>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {list_services.map((svc, index) => {
                    const IconComponent = Icons[svc.icon as keyof typeof Icons] as Icons.LucideIcon;
                    return (
                        <ServiceCard
                            key={svc.id || index}
                            data={svc}
                            index={index}
                            icon={IconComponent}
                        />
                    );
                })}
            </div>
        </HomeLayout>
    );
};

export default ListOfServices;
