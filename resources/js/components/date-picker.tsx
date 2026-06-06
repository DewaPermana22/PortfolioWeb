import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { cn } from "@/lib/utils"
import "react-day-picker/dist/style.css";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "./tiptap-ui-primitive/button"

export interface DatePickerProps {
    date?: Date
    setDate?: (date: Date | undefined) => void
    placeholder?: string
    className?: string
    disabled?: (date: Date) => boolean;
}

function DatePicker({ date, setDate, placeholder = "Pick a date", className, disabled }: DatePickerProps) {
    const [open, setOpen] = React.useState(false)
    const defaultClassNames = getDefaultClassNames()

    const handleSelect = (selectedDate: Date | undefined) => {
        setDate?.(selectedDate)
        if (selectedDate) {
            setOpen(false)
        }
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    data-slot="date-picker-trigger"
                    className={cn(
                        "border-input nunito-medium text-muted-foreground selection:bg-primary selection:text-primary-foreground flex h-9 w-full min-w-0 items-center justify-between rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                        date && "text-foreground",
                        className
                    )}
                >
                    <span>{date ? format(date, "yyyy-MM-dd") : placeholder}</span>
                    <CalendarIcon className="text-muted-foreground h-4 w-4 opacity-50" />
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto" align="start">
                <DayPicker
                    disabled={disabled}
                    mode="single"
                    captionLayout="dropdown"
                    classNames={{
                        caption_label: "hidden",
                        dropdown: cn(
                            "bg-transparent font-bold nunito-medium focus:outline-none cursor-pointer",
                            "dark:bg-zinc-900"
                        ),
                        today: `text-indigo-600 font-semibold`,
                        selected: `bg-indigo-600 border-indigo-600 text-white rounded-full`,
                        nav: `${defaultClassNames.nav} text-indigo-600`,
                        chevron: `${defaultClassNames.chevron} !fill-indigo-600`,
                    }}
                    selected={date}
                    onSelect={handleSelect}
                />
                <Button
                    variant="primary"
                    className="w-full rounded-sm! mt-5"
                    onClick={() => {
                        setDate?.(new Date());
                        setOpen(false);
                    }}
                >
                    Today
                </Button>
            </PopoverContent>
        </Popover>
    )
}

export { DatePicker }