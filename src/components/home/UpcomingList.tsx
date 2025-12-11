import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

interface UpcomingEvent {
    id: string;
    title: string;
    date: string;
    location: string;
    image: string;
    slug: string;
    price: string;
}

export function UpcomingList({ events }: { events: UpcomingEvent[] }) {
    return (
        <div className="space-y-4">
            {events.map((event) => (
                <Link key={event.id} href={`/event/${event.slug}`} className="block">
                    <Card className="flex overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                        <div
                            className="w-24 bg-cover bg-center sm:w-32"
                            style={{ backgroundImage: `url(${event.image})` }}
                        />
                        <CardContent className="flex-1 p-4">
                            <h3 className="mb-1 text-base font-bold text-brand-primary line-clamp-1">
                                {event.title}
                            </h3>
                            <div className="mb-2 flex flex-col space-y-1 text-xs text-gray-500 sm:flex-row sm:space-x-4 sm:space-y-0">
                                <div className="flex items-center">
                                    <Calendar className="mr-1 h-3 w-3" />
                                    {event.date}
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="mr-1 h-3 w-3" />
                                    {event.location}
                                </div>
                            </div>
                            <p className="text-sm font-semibold text-brand-accent">{event.price}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    );
}
