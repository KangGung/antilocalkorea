import React from 'react';
import { Globe } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Help Center</a></li>
                            <li><a href="#" className="hover:underline">AirCover</a></li>
                            <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
                            <li><a href="#" className="hover:underline">Disability support</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Hosting</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">K-Stay your home</a></li>
                            <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
                            <li><a href="#" className="hover:underline">Hosting resources</a></li>
                            <li><a href="#" className="hover:underline">Community forum</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">K-Stay</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Newsroom</a></li>
                            <li><a href="#" className="hover:underline">New features</a></li>
                            <li><a href="#" className="hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:underline">Investors</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-gray-600">
                        © 2024 K-Stay, Inc. · <a href="#" className="hover:underline">Privacy</a> · <a href="#" className="hover:underline">Terms</a> · <a href="#" className="hover:underline">Sitemap</a>
                    </div>
                    <div className="flex items-center gap-6 font-medium text-sm text-gray-900">
                        <button className="flex items-center gap-2 hover:underline">
                            <Globe size={16} />
                            English (US)
                        </button>
                        <button className="hover:underline">
                            $ USD
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
