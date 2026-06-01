import React, { useState, useCallback, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";
import {
    WalletIcon,
    Banknote,
    QrCode,
    CalendarClock,
    ArrowRightLeft,
    ChevronRight,
    Building2
} from "lucide-react";
import { ContractDetail } from "@/types/data/Contract";
import useEmblaCarousel from 'embla-carousel-react';
import PaymentCard from './payment-card';

type PaymentMethod = 'cash' | 'qris' | 'installment' | 'transfer';

export default function PaymentDialog({ contract }: { contract: ContractDetail }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        watchDrag: false,
        duration: 25
    });

    const [currentStep, setCurrentStep] = useState<number>(0);
    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
    const [selectedBank, setSelectedBank] = useState<string | null>(null);

    const paymentMethods = [
        { id: 'cash', title: 'Cash', desc: 'Pay with cash directly through the cashier', icon: Banknote },
        { id: 'qris', title: 'QRIS', desc: 'Instant scan via e-wallet or mobile banking', icon: QrCode },
        { id: 'installment', title: 'Installment', desc: 'Periodic structured payment scheme', icon: CalendarClock },
        { id: 'transfer', title: 'Bank Transfer', desc: 'Manual transfer or Virtual Account payment', icon: ArrowRightLeft },
    ];

    const bankOptions = [
        { id: 'bca', name: 'Bank Jago', desc: '24/7 online, automatic verification' },
        { id: 'bri', name: 'Bank BRI', desc: 'Wide network and fast processing' },
        { id: 'mandiri', name: 'Gopay', desc: 'Instant process via Livin\' app' },
        { id: 'bni', name: 'Dana', desc: 'Supports Virtual Account and manual transfers' },
    ];

    const onSelect = useCallback((emblaApi: any) => {
        setCurrentStep(emblaApi.selectedScrollSnap());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on('select', onSelect);
        return () => {
            emblaApi.off('select', onSelect);
        };
    }, [emblaApi, onSelect]);

    const handleNext = () => {
        if (emblaApi && selectedMethod) {
            emblaApi.scrollNext();
        }
    };

    const handleBack = () => {
        if (emblaApi) {
            emblaApi.scrollPrev();
        }
    };

    const handleSubmit = () => {
        console.log("Processing:", { selectedMethod, selectedBank });
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <IconButton
                    text={`${contract.payment_status === 'unpaid' ? 'Payment' : 'Payment History'}`}
                    variant="indigo"
                    icon={WalletIcon}
                />
            </DialogTrigger>
            <DialogContent className="sm:max-w-120 overflow-hidden">
                <DialogHeader>
                    <DialogTitle>
                        {currentStep === 0 ? "Select Payment Method" : "Select Bank"}
                    </DialogTitle>
                    <DialogDescription>
                        {currentStep === 0
                            ? "Please choose an available payment method to proceed with your transaction."
                            : "Please choose your preferred banking account to receive your transfer details."
                        }
                    </DialogDescription>
                </DialogHeader>
                <div className="overflow-hidden mt-2" ref={emblaRef}>
                    <div className="flex touch-none">
                        <div className="flex-none w-full pr-2 pl-2 min-w-0 min-h-85">
                            <div className="space-y-3 py-1">
                                {paymentMethods.map((method) => (
                                    <PaymentCard
                                        key={method.id}
                                        title={method.title}
                                        description={method.desc}
                                        icon={method.icon}
                                        isSelected={selectedMethod === method.id}
                                        onClick={() => setSelectedMethod(method.id as PaymentMethod)}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="flex-none w-full min-w-0 pr-2 pl-2 min-h-85">
                            <div className="space-y-3 py-1">
                                {bankOptions.map((bank) => (
                                    <PaymentCard
                                        key={bank.id}
                                        title={bank.name}
                                        description={bank.desc}
                                        icon={Building2}
                                        isSelected={selectedBank === bank.id}
                                        onClick={() => setSelectedBank(bank.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <DialogFooter className="mt-4 pt-4 border-t border-neutral-100 dark:border-white/5 flex sm:justify-between items-center gap-2">
                    {currentStep === 1 ? (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleBack}>
                            Back
                        </Button>
                    ) : (
                        <div />
                    )}

                    {currentStep === 0 ? (
                        <Button
                            size="sm"
                            onClick={handleNext}
                            disabled={!selectedMethod}
                        >
                            Next
                        </Button>
                    ) : (
                        <Button
                            size="sm"
                            onClick={handleSubmit}
                            disabled={!selectedBank}
                        >
                            Confirm Payment
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}