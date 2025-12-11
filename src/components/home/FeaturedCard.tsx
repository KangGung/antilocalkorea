import Link from "next/link";
import { MapPin, Calendar } from "lucide-react";

interface FeaturedCardProps {
    title: string;
    location: string;
    date: string;
    image: string;
    slug: string;
    price: string;
}

export function FeaturedCard({
    title,
    location,
    date,
    image,
    slug,
    price,
}: FeaturedCardProps) {
    return (
        <Link href={`/event/${slug}`} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[2/1]">
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                <div className="mb-2 flex items-center space-x-4 text-sm font-medium text-white/90">
                    <div className="flex items-center">
                        <MapPin className="mr-1 h-4 w-4" />
                        {location}
                    </div>
                    <div className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" />
                        {date}
                    </div>
                </div>
                <h2 className="mb-2 text-2xl font-bold leading-tight sm:text-3xl">
                    {title}
                </h2>
                <p className="font-semibold text-brand-accent">{price}</p>
            </div>
        </Link>
    );
}
