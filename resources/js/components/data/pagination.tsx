import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Pagination({ meta }: { meta: any }) {
    if (!meta.links || meta.data.length === 0) return null;
    return (
        <nav
            aria-label="Pagination Navigation"
            className="flex items-center justify-between px-4 py-4 border-t border-sidebar-border/70 bg-muted/20"
        >
            <div className="text-xs text-muted-foreground" aria-live="polite">
                Showing <span className="font-medium text-foreground">{meta.from}</span> to{' '}
                <span className="font-medium text-foreground">{meta.to}</span> of{' '}
                <span className="font-medium text-foreground">{meta.total}</span> results
            </div>
            <div className="flex items-center gap-2">
                {meta.links.map((link: any, i: number) => {
                    const isPrev = link.label.includes('Previous');
                    const isNext = link.label.includes('Next');
                    const isPageNumber = !isPrev && !isNext;
                    return (
                        <Button
                            key={i}
                            variant={link.active ? 'default' : 'outline'}
                            size="sm"
                            asChild
                            disabled={!link.url}
                            className={cn(
                                "h-8 w-8 p-0 text-neutral-800 dark:text-white text-xs transition-transform active:scale-95",
                                link.active && "bg-indigo-600 text-white hover:bg-indigo-700 pointer-events-none",
                                !link.url && "opacity-40 cursor-not-allowed"
                            )}
                        >
                            <Link
                                href={link.url ?? '#'}
                                aria-label={isPrev ? "Go to previous page" : isNext ? "Go to next page" : `Go to page ${link.label}`}
                                aria-current={link.active ? "page" : undefined}
                            >
                                {isPrev && <ChevronLeft className="w-4 h-4" aria-hidden="true" />}
                                {isNext && <ChevronRight className="w-4 h-4" aria-hidden="true" />}
                                {isPageNumber && link.label}
                            </Link>
                        </Button>
                    );
                })}
            </div>
        </nav>
    );
}