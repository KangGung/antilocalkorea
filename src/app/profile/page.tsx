import { Header } from "@/components/Header";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Calendar, MapPin, LogOut } from "lucide-react";

// Dummy Data
const USER = {
    name: "Alex Johnson",
    email: "alex.j@example.com",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
};

const BOOKINGS = [
    {
        id: "b1",
        eventTitle: "Gyeongbokgung Palace Night Tour with Hanbok",
        date: "Sat, Nov 25 • 7:00 PM",
        location: "Jongno-gu, Seoul",
        qty: 2,
        price: "₩70,000",
        status: "Confirmed",
        image: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
        id: "b2",
        eventTitle: "Han River Sunset Kayaking",
        date: "Sun, Nov 26 • 5:00 PM",
        location: "Banpo Hangang Park",
        qty: 1,
        price: "₩45,000",
        status: "Confirmed",
        image: "https://images.unsplash.com/photo-1535120927584-0230f40fc1e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
];

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <Header />

            <main className="mx-auto max-w-md space-y-6 p-4">
                {/* User Info Card */}
                <Card className="border-none shadow-sm">
                    <CardContent className="flex items-center justify-between p-6">
                        <div className="flex items-center space-x-4">
                            <div
                                className="h-16 w-16 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${USER.avatar})` }}
                            />
                            <div>
                                <h2 className="text-lg font-bold text-brand-primary">{USER.name}</h2>
                                <p className="text-sm text-gray-500">{USER.email}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500">
                            <LogOut className="h-5 w-5" />
                        </Button>
                    </CardContent>
                </Card>

                {/* My Bookings */}
                <div>
                    <h3 className="mb-4 text-lg font-bold text-brand-primary">My Bookings</h3>
                    <div className="space-y-4">
                        {BOOKINGS.map((booking) => (
                            <Card key={booking.id} className="overflow-hidden border-none shadow-sm">
                                <div className="flex">
                                    <div
                                        className="w-24 bg-cover bg-center sm:w-32"
                                        style={{ backgroundImage: `url(${booking.image})` }}
                                    />
                                    <CardContent className="flex-1 p-4">
                                        <div className="mb-1 flex justify-between">
                                            <h4 className="font-bold text-brand-primary line-clamp-1">
                                                {booking.eventTitle}
                                            </h4>
                                            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full h-fit">
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="mb-2 space-y-1 text-xs text-gray-500">
                                            <div className="flex items-center">
                                                <Calendar className="mr-1 h-3 w-3" />
                                                {booking.date}
                                            </div>
                                            <div className="flex items-center">
                                                <MapPin className="mr-1 h-3 w-3" />
                                                {booking.location}
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">
                                                {booking.qty} ticket{booking.qty > 1 ? "s" : ""}
                                            </span>
                                            <span className="font-bold text-brand-primary">
                                                {booking.price}
                                            </span>
                                        </div>
                                    </CardContent>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
