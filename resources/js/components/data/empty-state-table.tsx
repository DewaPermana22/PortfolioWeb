type EmptyStateTableProps = {
    text?: string;
    description?: string;
}

const EmptyTable = ({ text, description }: EmptyStateTableProps) => {
    return (
        <tr>
            <td colSpan={10} className="py-12">
                <div className="flex flex-col items-center justify-center text-center">
                    <img
                        src="/empty.webp"
                        alt="No Data"
                        className="w-40 h-auto opacity-80 mb-4"
                    />
                    <p className="text-sm text-muted-foreground font-medium">
                        {text || 'No data available'}
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                        {description || 'Please add new data to see it here.'}
                    </p>
                </div>
            </td>
        </tr>
    )
}

export default EmptyTable