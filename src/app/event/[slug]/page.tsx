"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, User, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/BookingModal";

// Dummy Data (in a real app, fetch based on slug)
const EVENT_DATA = {
    title: "Gyeongbokgung Palace Night Tour with Hanbok",
    subtitle: "Experience the magic of the palace at night with a guided tour.",
    host: {
        name: "Ji-min Kim",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        rating: 4.9,
    },
    location: "Gyeongbokgung Palace, Seoul",
    date: "Sat, Nov 25 • 7:00 PM - 9:00 PM",
    price: 35000,
    image: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: `
    Join us for an unforgettable evening at Gyeongbokgung Palace! We'll start by renting beautiful Hanboks (traditional Korean clothing) which grants us free entry to the palace.
    
    As we walk through the illuminated grounds, I'll share fascinating stories about the Joseon Dynasty, the architecture, and the secret lives of the royals.
    
    What's included:
    - Hanbok rental fee
    - Guided tour in English
    - Professional photos taken by me
    
    Meeting point: Gyeongbokgung Station Exit 5.
    Please arrive 10 minutes early.
  `,
};

export default function EventDetailPage() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const handleBook = async (qty: number) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Booked", qty, "tickets");
    };

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* Hero Image */}
            <div className="relative h-[40vh] w-full">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${EVENT_DATA.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent" />

                {/* Header Actions */}
                <div className="absolute left-0 top-0 flex w-full items-center justify-between p-4">
                    <Link
                        href="/"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30"
                    >
                        <ArrowLeft className="h-6 w-6 text-white" />
                    </Link>
                    <div className="flex space-x-3">
                        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30">
                            <Share2 className="h-5 w-5 text-white" />
                        </button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30">
                            <Heart className="h-5 w-5 text-white" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-md px-5 -mt-6 relative z-10 bg-white rounded-t-3xl pt-8">
                {/* Title & Host */}
                <div className="mb-6">
                    <h1 className="mb-2 text-2xl font-bold leading-tight text-brand-primary">
                        {EVENT_DATA.title}
                    </h1>
                    <p className="mb-4 text-gray-500">{EVENT_DATA.subtitle}</p>

                    <div className="flex items-center space-x-3 rounded-xl bg-gray-50 p-3">
                        <div
                            className="h-10 w-10 rounded-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${EVENT_DATA.host.avatar})` }}
                        />
                        <div>
                            <p className="text-sm font-medium text-brand-primary">
                                Hosted by {EVENT_DATA.host.name}
                            </p>
                            <div className="flex items-center text-xs text-gray-500">
                                <User className="mr-1 h-3 w-3" />
                                Super Host • ⭐ {EVENT_DATA.host.rating}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="mb-8 space-y-4">
                    <div className="flex items-start space-x-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-accent">
                            <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-medium text-brand-primary">Date & Time</p>
                            <p className="text-sm text-gray-500">{EVENT_DATA.date}</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-accent">
                            <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-medium text-brand-primary">Location</p>
                            <p className="text-sm text-gray-500">{EVENT_DATA.location}</p>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                    <h3 className="mb-3 text-lg font-bold text-brand-primary">About</h3>
                    <div className="whitespace-pre-line text-gray-600 leading-relaxed">
                        {EVENT_DATA.description}
                    </div>
                </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 z-40 w-full border-t border-gray-100 bg-white px-5 py-4 safe-area-bottom">
                <div className="mx-auto flex max-w-md items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500">Price per person</p>
                        <p className="text-xl font-bold text-brand-primary">
                            ₩{EVENT_DATA.price.toLocaleString()}
                        </p>
                    </div>
                    <Button size="lg" onClick={() => setIsBookingOpen(true)}>
                        Book Now
                    </Button>
                </div>
            </div>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                eventTitle={EVENT_DATA.title}
                price={EVENT_DATA.price}
                onConfirm={handleBook}
            />
        </div>
    );
}
