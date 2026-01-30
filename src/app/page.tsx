'use client';

import { useRouter } from 'next/navigation';
import HomeHero from '@/frontend/sections/HomeHero';
import RecentSaves from '@/frontend/sections/RecentSaves';
import Recommendations from '@/frontend/sections/Recommendations';
import { getSearchHistory } from '@/frontend/utils/localStorage';
import { useState, useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    setHistory(getSearchHistory().slice(0, 5));
  }, []);

  const handleSearch = (query: string) => {
    router.push(`/explore?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HomeHero onSearch={handleSearch} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Recent Saves */}
        <RecentSaves limit={4} />

        {/* Seasonal Recommendations */}
        <div className="my-20">
          <Recommendations />
        </div>

        {/* Search History */}
        {history.length > 0 && (
          <div className="py-12 border-t">
            <h2 className="text-2xl font-bold mb-6">Recent Searches</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {history.map((item) => (
                <button
                  key={item.timestamp}
                  onClick={() => handleSearch(item.query)}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition text-left"
                >
                  <p className="font-medium text-gray-900">{item.query}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    // </div>
  );
}
