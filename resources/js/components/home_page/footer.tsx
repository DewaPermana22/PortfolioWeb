"use client";

import { ArrowUpToLineIcon } from "lucide-react";
import TextLink from "../text-link";
import IconButton from "../ui/icon-button";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="relative z-10 border-t border-neutral-200 dark:border-white/5 bg-white/50 dark:bg-[#0a0a0a]/50 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between">

                {/* Social Links & Back to Top */}
                <div className="flex items-center justify-center space-x-8 md:order-2">
                    <a href="https://github.com/username-kamu" target="_blank" rel="noopener noreferrer"
                        className="text-sm font-medium text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-indigo-400 transition-colors">
                        Github
                    </a>
                    <a href="https://linkedin.com/in/username-kamu" target="_blank" rel="noopener noreferrer"
                        className="text-sm font-medium text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-indigo-400 transition-colors">
                        LinkedIn
                    </a>

                    {/* Tombol Back to Top Inline */}
                    <IconButton
                        label="Back To Top"
                        title="Back To Top"
                        variant="outline"
                        className="hover:text-indigo-600"
                        icon={ArrowUpToLineIcon}
                        onClick={scrollToTop}
                    />
                </div>

                {/* Copyright & Versioning */}
                <div className="mt-8 md:order-1 md:mt-0 flex flex-col items-center md:items-start space-y-1">
                    <p className="font-medium text-neutral-900 dark:text-white/80">
                        &copy; {currentYear} Dewa Permana.
                    </p>
                    <p className="text-xs tracking-wider text-neutral-500 dark:text-white/40">
                        Version 3.1 • <TextLink className="hover:text-indigo-600 transition-colors">Lihat Versi Sebelumnya</TextLink>
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
