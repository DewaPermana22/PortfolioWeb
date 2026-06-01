import React, { useState, useEffect } from 'react';
import { DownloadIcon, Sun, Moon, MenuIcon, XIcon } from 'lucide-react';
import { Toggle } from '../ui/toggle';
import IconButton from '../ui/icon-button';
import { useAppearance } from '@/hooks/use-appearance';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentPath, setCurrentPath] = useState("");
    const { resolvedAppearance, updateAppearance } = useAppearance();

    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    const handleThemeToggle = () => {
        const nextTheme = resolvedAppearance === 'dark' ? 'light' : 'dark';
        updateAppearance(nextTheme);
    };

    const menu = [
        { label: "Projects", link: '/projects' },
        { label: "Experiences", link: '/experiences' },
        { label: "Honors & Awards", link: '/honors-and-awards' }
    ];

    return (
        <nav className="z-100 relative w-full border-b border-neutral-200 bg-white backdrop-blur-xl px-6 py-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#0a0a0a]/70">
            <div className="mx-auto max-w-6xl">
                <div className="flex items-center justify-between">
                    <div className='flex items-center gap-2'>
                        <img className='size-8' src='favicon.svg'/>
                    <a href="/" className="nunito-bold text-lg tracking-tighter text-neutral-900 transition-colors dark:text-white">
                        Dewa Permana
                    </a>
                    </div>
                    <div className="hidden items-center gap-6 md:flex">
                        <nav className="flex items-center gap-6">
                            {menu.map((item, index) => {
                                const isActive = currentPath === item.link;
                                return (
                                    <a
                                        key={index}
                                        href={item.link}
                                        className={`text-sm nunito-semibold capitalize transition-colors ${
                                            isActive
                                            ? "text-indigo-600 dark:text-white"
                                            : "text-neutral-600 hover:text-indigo-600 dark:text-white/70 dark:hover:text-white"
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                );
                            })}
                        </nav>
                        <div className="flex items-center gap-3 border-l border-neutral-200 pl-6 dark:border-white/10">
                            <Toggle
                                aria-label="Toggle theme"
                                pressed={resolvedAppearance === 'dark'}
                                onPressedChange={handleThemeToggle}
                                variant="outline"
                                size="sm"
                                className="border-neutral-200 text-neutral-600 hover:bg-neutral-100 data-[state=on]:bg-transparent dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                            >
                                {resolvedAppearance === 'dark' ? <Moon className="size-4" /> : <Sun className="size-4" />}
                            </Toggle>
                            <IconButton
                                icon={DownloadIcon}
                                text="Download CV"
                                label="Download CV"
                                className="h-8 rounded-md px-3 text-xs nunito-bold text-white shadow-sm transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-3 md:hidden">
                        <Toggle
                            aria-label="Toggle theme"
                            pressed={resolvedAppearance === 'dark'}
                            onPressedChange={handleThemeToggle}
                            variant="outline"
                            size="sm"
                            className="border-neutral-200 text-neutral-600 hover:bg-neutral-100 data-[state=on]:bg-transparent dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                        >
                            {resolvedAppearance === 'dark' ? <Moon className="size-4" /> : <Sun className="size-4" />}
                        </Toggle>
                        <IconButton aria-label='Toggle Menu' label='Toggle Menu' variant='outline' icon={isOpen ? XIcon : MenuIcon} onClick={() => setIsOpen(!isOpen)} />
                    </div>
                </div>
            </div>
            <div className={`absolute left-0 top-full w-full border-b border-neutral-200 bg-white transition-all duration-300 ease-in-out dark:border-white/10 dark:bg-[#0a0a0a]/95 md:hidden ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="flex flex-col gap-4 px-6 py-6">
                    {menu.map((item, index) => {
                        const isActive = currentPath === item.link;
                        return (
                            <a
                                key={index}
                                href={item.link}
                                className={`text-sm nunito-semibold capitalize transition-colors ${
                                    isActive
                                    ? "text-indigo-600 dark:text-white border-l-2 border-indigo-600 pl-4"
                                    : "text-neutral-600 hover:text-indigo-600 dark:text-white/70 dark:hover:text-white"
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                    <IconButton
                        icon={DownloadIcon}
                        text="Download CV"
                        label="Download CV"
                        className="h-8 rounded-md px-3 text-xs font-semibold text-white shadow-sm transition-all"
                    />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
