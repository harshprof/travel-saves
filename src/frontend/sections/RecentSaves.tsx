'use client';

import { useEffect, useState } from 'react';
import { fetchAllSaves } from '@/frontend/api/saveApi';
import TravelCard from '@/components/TravelCard';
import { TravelSave } from '@/frontend/types/travel';

interface RecentSavesProps {
  limit?: number;
}

export default function RecentSaves({ limit = 4 }: RecentSavesProps) {
  const [saves, setSaves] = useState<TravelSave[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSaves = async () => {
      try {
        const allSaves = await fetchAllSaves();
        setSaves(allSaves.slice(0, limit));
      } catch (error) {
        console.error('Failed to load recent saves:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSaves();
  }, [limit]);

  if (isLoading) {
    return (
      <div className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Recent Saves</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (saves.length === 0) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">Recent Saves</h2>
        <p className="text-gray-700 font-medium mb-6">No saves yet. Start by adding your first travel save!</p>
      </div>
    );
  }

  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Recent Saves</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {saves.map((save) => (
          <TravelCard key={save._id} save={save} />
        ))}
      </div>
    </div>
  );
}
