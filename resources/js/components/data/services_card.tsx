import { services } from '@/types/data/Services'
import { LucideIcon } from 'lucide-react';
import React from 'react'
import * as Icons from 'lucide-react';

type ServicesCardProps = {
    data: services;
    index: number;
    icon: LucideIcon;
}

const ServicesCard = ({ data, index, icon: Icon }: ServicesCardProps) => {
    return (
        <article
            key={index}
            role="listitem"
            className="group rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 transition-all hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5 dark:hover:shadow-indigo-400/5"
        >
            <div
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
            >
                {Icon ? <Icon size={24} /> : <Icons.HelpCircle size={24} />}
            </div>
            <h3 className="mt-4 font-sans text-lg font-semibold text-neutral-900 dark:text-white">
                {data.name}
            </h3>
            <p className="mt-2 nunito-regular text-sm leading-relaxed text-neutral-500 dark:text-white/60">
                {data.description}
            </p>
        </article>
    )
}

export default ServicesCard;
