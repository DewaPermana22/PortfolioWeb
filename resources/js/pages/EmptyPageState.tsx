const EmptyPageState = ({ title, description }: { title: string, description: string }) => {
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
                className="text-2xl font-bold text-gray-900 mb-2"
            >
                {title}
            </h2>

            <p
                id="empty-state-description"
                className="text-gray-600 max-w-md"
            >
                {description}
            </p>
        </section>
    )
}

export default EmptyPageState
