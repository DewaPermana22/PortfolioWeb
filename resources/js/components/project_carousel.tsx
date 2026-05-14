import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import IconButton from '@/components/ui/icon-button'

interface Props {
    attachments: { attachment: string }[];
    projectName: string;
}

const ProjectCarousel = ({ attachments, projectName }: Props) => {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: 'start',
        duration: 30
    });

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const onSelect = useCallback((api: any) => {
        setSelectedIndex(api.selectedScrollSnap());
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect(emblaApi);
        emblaApi.on('reInit', onSelect).on('select', onSelect);
    }, [emblaApi, onSelect]);

    if (!attachments?.length) {
        return (
            <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-400">
                No images available
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 shadow-sm bg-neutral-100 dark:bg-neutral-900">
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex touch-pan-y [backface-visibility:hidden]">
                        {attachments.map((img, index) => (
                            <div className="relative flex-[0_0_100%] min-w-0 aspect-video" key={index}>
                                <img
                                    src={img.attachment}
                                    alt={`${projectName} ${index + 1}`}
                                    className="block h-full w-full object-cover select-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {attachments.length > 1 && (
                <div className="flex items-center gap-2">
                    <IconButton
                        variant="outline"
                        onClick={() => emblaApi?.scrollPrev()}
                        disabled={!canScrollPrev}
                        icon={ChevronLeft}
                        className="h-9 w-9"
                    />
                    <IconButton
                        variant="outline"
                        onClick={() => emblaApi?.scrollNext()}
                        disabled={!canScrollNext}
                        icon={ChevronRight}
                        className="h-9 w-9"
                    />
                    <div className="flex gap-1.5 ml-auto items-center">
                        {attachments.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => emblaApi?.scrollTo(i)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${selectedIndex === i
                                        ? 'w-6 bg-indigo-600'
                                        : 'w-1.5 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
                                    }`}
                                aria-label={`Slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default ProjectCarousel