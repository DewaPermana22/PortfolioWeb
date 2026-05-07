import { cn } from "@/lib/utils";
import { DataTableProps } from "@/types/data/custom-dashboard/dashboard";

export default function DataTable({ headers, children }: DataTableProps) {
    return (
        <article className="rounded-xl border border-sidebar-border/70 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 border-b border-sidebar-border/70 text-muted-foreground">
                        <tr>
                            {headers.map((header, index) => (
                                <th
                                    key={index}
                                    className={cn(
                                        "h-12 px-4 align-middle font-medium",
                                        index === headers.length - 1 ? "text-right pr-8" : "text-left"
                                    )}
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-sidebar-border/50 text-foreground nunito-regular">
                        {children}
                    </tbody>
                </table>
            </div>
        </article>
    );
}