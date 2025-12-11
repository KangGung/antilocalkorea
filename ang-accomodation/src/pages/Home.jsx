import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import { listings } from '../lib/mockData';
import { Filter, Map } from 'lucide-react';

const categories = [
    "Hanok", "Modern", "Countryside", "Beachfront", "City View", "Camping", "Luxury"
];

const Home = () => {
    const [activeCategory, setActiveCategory] = useState("Hanok");

    return (
        <Layout>
            {/* Categories Filter */}
            <div className="sticky top-20 z-40 bg-white shadow-sm pt-4 pb-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar pb-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`
                    flex flex-col items-center gap-2 min-w-fit pb-2 border-b-2 transition-colors
                    ${activeCategory === category
                                            ? 'border-gray-900 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}
                  `}
                                >
                                    <span className="text-sm font-medium">{category}</span>
                                </button>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center gap-2">
                            <button className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-2 text-sm font-medium hover:border-gray-900 transition-colors">
                                <Filter size={16} />
                                Filters
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Listings Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {listings.map((listing) => (
                        <Card key={listing.id} listing={listing} />
                    ))}
                </div>
            </div>

            {/* Floating Map Button (Mobile) */}
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 md:hidden">
                <button className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-medium hover:scale-105 transition-transform">
                    <Map size={18} />
                    Map
                </button>
            </div>
        </Layout>
    );
};

export default Home;
