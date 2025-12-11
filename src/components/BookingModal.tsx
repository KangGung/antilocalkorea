"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    eventTitle: string;
    price: number;
    onConfirm: (qty: number) => Promise<void>;
}

export function BookingModal({
    isOpen,
    onClose,
    eventTitle,
    price,
    onConfirm,
}: BookingModalProps) {
    const [qty, setQty] = useState(1);
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
        "idle"
    );

    if (!isOpen) return null;

    const handleConfirm = async () => {
        setStatus("loading");
        try {
            await onConfirm(qty);
            setStatus("success");
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
                <div className="w-full max-w-md rounded-t-2xl bg-white p-6 sm:rounded-2xl">
                    <div className="flex flex-col items-center justify-center space-y-4 py-8">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                            <Check className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-brand-primary">
                            Booking Confirmed!
                        </h3>
                        <p className="text-center text-gray-500">
                            You&apos;re all set for {eventTitle}.
                        </p>
                        <Button className="w-full" onClick={onClose}>
                            View My Bookings
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
            <div className="w-full max-w-md rounded-t-2xl bg-white p-6 sm:rounded-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-brand-primary">Confirm Booking</h3>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 hover:bg-gray-100"
                    >
                        <X className="h-5 w-5 text-gray-500" />
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Event</p>
                        <p className="text-lg font-semibold text-brand-primary">
                            {eventTitle}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">Quantity</p>
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setQty(Math.max(1, qty - 1))}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-xl font-medium hover:bg-gray-50"
                            >
                                -
                            </button>
                            <span className="text-xl font-bold w-8 text-center">{qty}</span>
                            <button
                                onClick={() => setQty(Math.min(10, qty + 1))}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-xl font-medium hover:bg-gray-50"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                        <div className="flex justify-between text-lg font-bold text-brand-primary">
                            <span>Total</span>
                            <span>₩{(price * qty).toLocaleString()}</span>
                        </div>
                    </div>

                    {status === "error" && (
                        <p className="text-sm text-red-500">
                            Something went wrong. Please try again.
                        </p>
                    )}

                    <Button
                        className="w-full"
                        size="lg"
                        onClick={handleConfirm}
                        disabled={status === "loading"}
                    >
                        {status === "loading" ? "Booking..." : "Confirm & Book"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
