import React from 'react'
import { PaymentCardProps } from '@/types/data/payment-card-props'

const PaymentCard: React.FC<PaymentCardProps> = ({
    title,
    description,
    icon: Icon,
    pathIcon,
    isSelected,
    onClick
}) => {
    return (
        <div
            onClick={onClick}
            className={`group flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 
                ${isSelected
                    ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-500/5 shadow-md shadow-indigo-600/5 ring-1 ring-indigo-600'
                    : 'border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5'
                }`}
        >
            <div
                className={`p-2.5 rounded-lg transition-colors duration-200 
                    ${isSelected
                        ? 'text-indigo-600 bg-indigo-100 dark:bg-indigo-500/10 '
                        : 'bg-neutral-50 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                    }`}
            >
                {pathIcon ? (
                    <img src={pathIcon} alt={`${title} icon`} className="size-8 object-contain" />
                ) : (
                    Icon && <Icon className="h-5 w-5" />
                )}
            </div>
            <div className="flex-1 text-left">
                <h4 className={`text-sm nunito-semibold transition-colors duration-200 ${isSelected ? 'text-indigo-600 ' : 'text-neutral-900 dark:text-white'}`}>
                    {title}
                </h4>
                <p className="nunito-regular text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    )
}

export default PaymentCard