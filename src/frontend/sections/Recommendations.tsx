'use client';

import { useState, useEffect } from 'react';
import { fetchAllSaves } from '@/frontend/api/saveApi';
import { MONTHS } from '@/backend/config/constants';
import TravelCard from '@/components/TravelCard';
import { TravelSave } from '@/frontend/types/travel';

export default function Recommendations() {
  const [savesPerMonth, setSavesPerMonth] = useState<Record<string, TravelSave[]>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const allSaves = await fetchAllSaves();

        // Group saves by best months
        const grouped: Record<string, TravelSave[]> = {};
        MONTHS.forEach((month) => {
          grouped[month] = allSaves.filter((save) =>
            save.bestMonths?.includes(month)
          );
        });

        setSavesPerMonth(grouped);
      } catch (error) {
        console.error('Failed to load recommendations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  if (isLoading) {
    return (
      <div className="py-12">
        <h2 className="text-3xl font-bold mb-8">Seasonal Recommendations</h2>
        <div className="bg-gray-100 rounded-lg h-40 animate-pulse" />
      </div>
    );
  }

  // Get current month
  const currentMonth = MONTHS[new Date().getMonth()];
  const currentMonthSaves = savesPerMonth[currentMonth] || [];

  if (currentMonthSaves.length === 0) {
    return (
      <div className="py-12">
        <h2 className="text-3xl font-bold mb-4">Seasonal Recommendations</h2>
        <p className="text-gray-600 mb-6">
          No recommendations for {currentMonth}. Try adding more saves with seasonal info!
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg px-6">
      <h2 className="text-3xl font-bold mb-2">✨ Best for {currentMonth}</h2>
      <p className="text-gray-600 mb-8">Destinations recommended for this season</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentMonthSaves.slice(0, 3).map((save) => (
          <TravelCard key={save._id} save={save} />
        ))}
      </div>
    </div>
  );
}
