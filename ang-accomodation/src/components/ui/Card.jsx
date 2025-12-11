import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';

const Card = ({ listing }) => {
    return (
        <Link to={`/rooms/${listing.id}`} className="group cursor-pointer block">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200 mb-3">
                <img
                    src={listing.imageUrl}
                    alt={listing.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 transition-colors">
                    <Heart className="text-white fill-black/50 hover:fill-rose-500 hover:text-rose-500 transition-colors" size={24} />
                </button>
                {listing.isGuestFavorite && (
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                        Guest favorite
                    </div>
                )}
            </div>

            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-900 truncate pr-2">{listing.location}</h3>
                <div className="flex items-center gap-1 text-sm">
                    <Star size={14} className="fill-black" />
                    <span>{listing.rating}</span>
                </div>
            </div>

            <p className="text-gray-500 text-sm">{listing.distance}</p>
            <p className="text-gray-500 text-sm">{listing.dates}</p>

            <div className="mt-1 flex items-baseline gap-1">
                <span className="font-semibold text-gray-900">${listing.price}</span>
                <span className="text-gray-900">night</span>
            </div>
        </Link>
    );
};

export default Card;
