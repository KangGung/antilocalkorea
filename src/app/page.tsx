import { Header } from "@/components/Header";
import { FeaturedCard } from "@/components/home/FeaturedCard";
import { TrendingCarousel } from "@/components/home/TrendingCarousel";
import { UpcomingList } from "@/components/home/UpcomingList";

// Dummy Data
const FEATURED_EVENT = {
  title: "Gyeongbokgung Palace Night Tour with Hanbok",
  location: "Jongno-gu, Seoul",
  date: "Sat, Nov 25 • 7:00 PM",
  image: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  slug: "gyeongbokgung-night-tour",
  price: "₩35,000",
};

const TRENDING_EVENTS = [
  {
    id: "1",
    title: "Han River Sunset Kayaking",
    image: "https://images.unsplash.com/photo-1535120927584-0230f40fc1e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 128,
    slug: "han-river-kayaking",
    price: "₩45,000",
  },
  {
    id: "2",
    title: "Traditional Kimchi Making Class",
    image: "https://images.unsplash.com/photo-1583224964978-2257b9607036?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 85,
    slug: "kimchi-making-class",
    price: "₩55,000",
  },
  {
    id: "3",
    title: "N Seoul Tower Hiking & Picnic",
    image: "https://images.unsplash.com/photo-1626262795893-125633802726?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 210,
    slug: "n-seoul-tower-hiking",
    price: "Free",
  },
];

const UPCOMING_EVENTS = [
  {
    id: "4",
    title: "Street Food Tour in Myeongdong",
    date: "Sun, Nov 26 • 5:00 PM",
    location: "Myeongdong, Seoul",
    image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    slug: "myeongdong-food-tour",
    price: "₩25,000",
  },
  {
    id: "5",
    title: "DMZ Half-Day Tour",
    date: "Mon, Nov 27 • 8:00 AM",
    location: "Paju, Gyeonggi-do",
    image: "https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    slug: "dmz-tour",
    price: "₩60,000",
  },
  {
    id: "6",
    title: "Makgeolli Brewing Experience",
    date: "Tue, Nov 28 • 2:00 PM",
    location: "Mapo-gu, Seoul",
    image: "https://images.unsplash.com/photo-1573453226996-5d654441ff3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    slug: "makgeolli-brewing",
    price: "₩50,000",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />

      <main className="mx-auto max-w-md space-y-8 p-4">
        {/* Search Placeholder */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search experiences..."
            className="w-full rounded-xl border-none bg-white py-3 pl-4 pr-10 shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-brand-primary"
            readOnly
          />
          <div className="absolute right-3 top-3 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Featured Section */}
        <section>
          <FeaturedCard {...FEATURED_EVENT} />
        </section>

        {/* Trending Section */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-brand-primary">
              Trending This Week
            </h2>
            <button className="text-sm font-medium text-brand-accent hover:underline">
              See All
            </button>
          </div>
          <TrendingCarousel events={TRENDING_EVENTS} />
        </section>

        {/* Upcoming Section */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-brand-primary">
              Upcoming Events
            </h2>
            <button className="text-sm font-medium text-brand-accent hover:underline">
              See All
            </button>
          </div>
          <UpcomingList events={UPCOMING_EVENTS} />
        </section>
      </main>
    </div>
  );
}
