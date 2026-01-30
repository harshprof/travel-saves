'use client';

import SearchBar from '../../components/SearchBar';
import Link from 'next/link';

interface HomeHeroProps {
  onSearch?: (query: string) => void;
}

export default function HomeHero({ onSearch }: HomeHeroProps) {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🌍 Your Personal Travel Database
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Stop losing travel ideas. Save, organize, and plan your next adventure in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/add"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              + Add Your First Save
            </Link>
            <Link
              href="/explore"
              className="bg-blue-600 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Explore Saves
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <SearchBar
            onSearch={onSearch || (() => {})}
            placeholder="Search by city, cuisine, or destination..."
          />
        </div>
      </div>
    </div>
  );
}
