import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="ml-1 flex items-center gap-2 flex-1 text-left text-sm">
            <AppLogoIcon className="size-8 fill-current text-indigo-600" />
                <span className="mb-0.5 text-neutral-800 dark:text-white truncate leading-tight font-semibold">
                    Portfolio Dewa Permana
                </span>
            </div>
        </>
    );
}
