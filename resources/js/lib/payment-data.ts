import { ArrowRightLeftIcon, BanknoteIcon, CalendarClockIcon, QrCodeIcon } from "lucide-react";

export const paymentMethods = [
        { id: 'cash', title: 'Cash', desc: 'Pay with cash directly through the cashier', icon: BanknoteIcon },
        { id: 'qris', title: 'QRIS', desc: 'Instant scan via e-wallet or mobile banking', icon: QrCodeIcon },
        { id: 'installment', title: 'Installment', desc: 'Periodic structured payment scheme', icon: CalendarClockIcon },
        { id: 'transfer', title: 'Bank Transfer', desc: 'Manual transfer or Virtual Account payment', icon: ArrowRightLeftIcon },
    ];

 export   const bankOptions = [
        { id: 'bca', name: 'Bank Jago', desc: '24/7 online, automatic verification', icon_path: '/payment/jago.svg' },
        { id: 'bri', name: 'Bank BRI', desc: 'Wide network and fast processing', icon_path: '/payment/bri.svg' },
        { id: 'mandiri', name: 'Gopay', desc: 'Instant process via Livin\' app', icon_path: '/payment/gopay.svg' },
        { id: 'dana', name: 'Dana', desc: 'Supports Virtual Account and manual transfers', icon_path: '/payment/dana.svg' },
    ];