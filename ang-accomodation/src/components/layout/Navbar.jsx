import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, User, Globe } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full bg-white z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                        <span className="text-2xl font-bold text-rose-500">K-Stay</span>
                    </Link>

                    {/* Search Bar (Desktop) */}
                    <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
                        <div className="w-full flex items-center border border-gray-300 rounded-full py-2.5 px-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex-1 font-medium text-sm text-gray-900 border-r border-gray-300 pr-4">
                                Anywhere
                            </div>
                            <div className="flex-1 font-medium text-sm text-gray-900 border-r border-gray-300 px-4 text-center">
                                Any week
                            </div>
                            <div className="flex-1 text-sm text-gray-500 px-4 text-center">
                                Add guests
                            </div>
                            <div className="bg-rose-500 p-2 rounded-full text-white">
                                <Search size={16} strokeWidth={2.5} />
                            </div>
                        </div>
                    </div>

                    {/* Right Menu */}
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-700">
                            <Link to="/host" className="hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">
                                K-Stay your home
                            </Link>
                            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <Globe size={18} />
                            </button>
                        </div>

                        {/* User Menu Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="flex items-center gap-2 border border-gray-300 rounded-full p-1 pl-3 hover:shadow-md transition-shadow"
                            >
                                <Menu size={18} />
                                <div className="bg-gray-500 text-white rounded-full p-1">
                                    <User size={18} fill="white" />
                                </div>
                            </button>

                            {isMenuOpen && (
                                <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                                    <Link to="/signup" className="block px-4 py-3 font-medium text-gray-900 hover:bg-gray-50">Sign up</Link>
                                    <Link to="/login" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 border-b border-gray-100">Log in</Link>
                                    <Link to="/host" className="block px-4 py-3 text-gray-600 hover:bg-gray-50">K-Stay your home</Link>
                                    <Link to="/help" className="block px-4 py-3 text-gray-600 hover:bg-gray-50">Help Center</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
