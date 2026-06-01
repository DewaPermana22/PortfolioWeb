import { LucideIcon } from "lucide-react"

export interface PaymentCardProps {
    title: string
    description: string
    icon: LucideIcon
    isSelected: boolean
    onClick: () => void
}