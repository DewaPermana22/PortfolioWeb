import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: LucideIcon;
    iconSize?: number;
    variant?: 'indigo' | 'destructive' | 'outline' | 'ghost' | 'error' | 'warning' | 'success';
    text?: string;
    label?: string;
}

const IconButton = ({
    icon: Icon,
    iconSize = 16,
    variant = 'indigo',
    className,
    text,
    label,
    ...props
}: IconButtonProps) => {

    const variants = {
        indigo: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm",
        error: "bg-red-600 hover:bg-red-700 text-white shadow-sm",
        success: "bg-green-500 hover:bg-green-600 text-neutral-900 shadow-sm",
        warning: "bg-yellow-500 hover:bg-yellow-600 text-white shadow-sm",
        destructive: "bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-sm",
        outline: "border border-sidebar-border bg-background hover:bg-muted text-foreground",
        ghost: "hover:bg-muted text-muted-foreground hover:text-foreground",
    };

    return (
        <button
            title={label || text}
            aria-label={text || label}
            className={cn(
                "inline-flex items-center justify-center rounded-md transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none h-8 px-3 cursor-pointer",
                !text && "w-8 px-0",
                variants[variant],
                className
            )}
            {...props}
        >
            <Icon size={iconSize} strokeWidth={2} aria-hidden="true" />
            {text && <span className="ml-2 text-sm font-medium">{text}</span>}
        </button>
    );
};

export default IconButton;
