import { EmptyStateProps } from "@/types/data/custom-dashboard/dashboard"

const EmptyPageState = ({ title, description }: EmptyStateProps) => {
    return (
        <section
            className='w-full h-full flex flex-col justify-center items-center p-8 text-center'
            aria-labelledby="empty-state-title"
            aria-describedby="empty-state-description"
        >
            <img
                src="/empty.webp"
                alt="Empty State Image"
                aria-hidden="true"
                className="w-40 h-auto opacity-80 mb-6"
            />

            <h2
                id="empty-state-title"
                className="text-2xl nunito-bold mb-2"
            >
                {title}
            </h2>

            <p
                id="empty-state-description"
                className="text-gray-600 nunito-medium max-w-md"
            >
                {description}
            </p>
        </section>
    )
}

export default EmptyPageState
