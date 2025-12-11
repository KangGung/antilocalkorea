import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import { listings } from '../lib/mockData';
import { Star, Share, Heart, MapPin, Wifi, Car, Coffee, Utensils } from 'lucide-react';

const ListingDetails = () => {
    const { id } = useParams();
    const listing = listings.find(l => l.id === parseInt(id));

    if (!listing) {
        return (
            <Layout>
                <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                    <h1 className="text-2xl font-bold">Listing not found</h1>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">{listing.title}</h1>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm font-medium underline cursor-pointer">
                            <Star size={16} className="fill-black" />
                            <span>{listing.rating}</span>
                            <span className="mx-1">·</span>
                            <span>12 reviews</span>
                            <span className="mx-1">·</span>
                            <span>{listing.location}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                                <Share size={16} />
                                Share
                            </button>
                            <button className="flex items-center gap-2 text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                                <Heart size={16} />
                                Save
                            </button>
                        </div>
                    </div>
                </div>

                {/* Images Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-[300px] md:h-[480px] rounded-xl overflow-hidden mb-12 relative">
                    <div className="md:col-span-2 md:row-span-2 h-full">
                        <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer" />
                    </div>
                    <div className="hidden md:block h-full">
                        <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2684&auto=format&fit=crop" alt="Interior 1" className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer" />
                    </div>
                    <div className="hidden md:block h-full">
                        <img src="https://images.unsplash.com/photo-1512918760532-3ed868d893ad?q=80&w=2670&auto=format&fit=crop" alt="Interior 2" className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer" />
                    </div>
                    <div className="hidden md:block h-full">
                        <img src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2670&auto=format&fit=crop" alt="Interior 3" className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer" />
                    </div>
                    <div className="hidden md:block h-full relative">
                        <img src="https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=2671&auto=format&fit=crop" alt="Interior 4" className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer" />
                        <button className="absolute bottom-4 right-4 bg-white border border-gray-900 px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-100 transition-colors">
                            Show all photos
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Left Column: Details */}
                    <div className="md:col-span-2">
                        <div className="border-b border-gray-200 pb-8 mb-8">
                            <h2 className="text-xl font-semibold mb-1">Entire home hosted by Host</h2>
                            <p className="text-gray-600">4 guests · 2 bedrooms · 2 beds · 1 bath</p>
                        </div>

                        <div className="border-b border-gray-200 pb-8 mb-8 space-y-6">
                            <div className="flex gap-4">
                                <MapPin className="text-gray-900 mt-1" size={24} />
                                <div>
                                    <h3 className="font-medium">Great location</h3>
                                    <p className="text-gray-500 text-sm">100% of recent guests gave the location a 5-star rating.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Key className="text-gray-900 mt-1" size={24} />
                                <div>
                                    <h3 className="font-medium">Great check-in experience</h3>
                                    <p className="text-gray-500 text-sm">100% of recent guests gave the check-in process a 5-star rating.</p>
                                </div>
                            </div>
                        </div>

                        <div className="border-b border-gray-200 pb-8 mb-8">
                            <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 text-gray-700"><Wifi size={20} /> Wifi</div>
                                <div className="flex items-center gap-3 text-gray-700"><Car size={20} /> Free parking</div>
                                <div className="flex items-center gap-3 text-gray-700"><Coffee size={20} /> Coffee maker</div>
                                <div className="flex items-center gap-3 text-gray-700"><Utensils size={20} /> Kitchen</div>
                            </div>
                            <Button variant="outline" className="mt-6">Show all 20 amenities</Button>
                        </div>
                    </div>

                    {/* Right Column: Booking Card */}
                    <div className="relative">
                        <div className="sticky top-24 border border-gray-200 rounded-xl p-6 shadow-xl bg-white">
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <span className="text-2xl font-bold">${listing.price}</span>
                                    <span className="text-gray-600"> night</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm">
                                    <Star size={14} className="fill-black" />
                                    <span className="font-medium">{listing.rating}</span>
                                    <span className="text-gray-500 underline">12 reviews</span>
                                </div>
                            </div>

                            <div className="border border-gray-400 rounded-lg mb-4">
                                <div className="grid grid-cols-2 border-b border-gray-400">
                                    <div className="p-3 border-r border-gray-400">
                                        <div className="text-[10px] font-bold uppercase text-gray-800">Check-in</div>
                                        <div className="text-sm">Nov 25</div>
                                    </div>
                                    <div className="p-3">
                                        <div className="text-[10px] font-bold uppercase text-gray-800">Checkout</div>
                                        <div className="text-sm">Nov 30</div>
                                    </div>
                                </div>
                                <div className="p-3">
                                    <div className="text-[10px] font-bold uppercase text-gray-800">Guests</div>
                                    <div className="text-sm">1 guest</div>
                                </div>
                            </div>

                            <Button className="w-full mb-4" size="lg">Reserve</Button>

                            <p className="text-center text-sm text-gray-500 mb-4">You won't be charged yet</p>

                            <div className="space-y-3 text-gray-600">
                                <div className="flex justify-between">
                                    <span className="underline">${listing.price} x 5 nights</span>
                                    <span>${listing.price * 5}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="underline">Cleaning fee</span>
                                    <span>$50</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="underline">Service fee</span>
                                    <span>$80</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${listing.price * 5 + 130}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

// Helper component for the Key icon since it wasn't imported
const Key = ({ className, size }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="m21 2-2 2m-7.6 7.6a6.5 6.5 0 1 1 5.3-5.3L21 2l-2 2-2 2-2 2-2 2-2 2-2 2-2 2" />
        <circle cx="7.5" cy="15.5" r="5.5" />
    </svg>
);

export default ListingDetails;
