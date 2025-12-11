import Link from "next/link";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

interface TrendingEvent {
    id: string;
    title: string;
    image: string;
    rating: number;
    reviews: number;
    slug: string;
    price: string;
}

export function TrendingCarousel({ events }: { events: TrendingEvent[] }) {
    return (
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
            {events.map((event) => (
                <Link key={event.id} href={`/event/${event.slug}`} className="min-w-[280px] flex-none">
                    <Card className="overflow-hidden border-none shadow-none hover:shadow-card transition-shadow">
                        <div
                            className="aspect-[4/3] w-full bg-cover bg-center rounded-xl"
                            style={{ backgroundImage: `url(${event.image})` }}
                        />
                        <CardContent className="p-4">
                            <div className="mb-1 flex items-center space-x-1 text-sm text-yellow-500">
                                <Star className="h-4 w-4 fill-current" />
                                <span className="font-medium text-brand-primary">{event.rating}</span>
                                <span className="text-gray-400">({event.reviews})</span>
                            </div>
                            <h3 className="mb-1 text-lg font-bold text-brand-primary line-clamp-1">
                                {event.title}
                            </h3>
                            <p className="text-sm font-semibold text-gray-900">{event.price}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    );
}
