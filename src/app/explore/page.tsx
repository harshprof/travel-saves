'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { fetchAllSaves, searchSaves } from '@/frontend/api/saveApi';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import TravelCard from '@/components/TravelCard';
import { TravelSaveFilters, TravelSave } from '@/frontend/types/travel';
import { saveSearchHistory } from '@/frontend/utils/localStorage';

function ExplorePageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [saves, setSaves] = useState<TravelSave[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<TravelSaveFilters>({});
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    loadSaves();
  }, [filters, searchQuery]);

  const loadSaves = async () => {
    setIsLoading(true);
    try {
      let results: TravelSave[];

      if (searchQuery) {
        results = await searchSaves(searchQuery);
        saveSearchHistory(searchQuery, filters);
      } else {
        results = await fetchAllSaves(filters);
      }

      setSaves(results);
    } catch (error) {
      console.error('Failed to load saves:', error);
      setSaves([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: TravelSaveFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Explore Saves</h1>
          <p className="text-gray-800 font-medium">Browse and discover your travel ideas</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterBar onFiltersChange={handleFilterChange} />
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-800 font-medium">
            {isLoading ? 'Loading...' : `Found ${saves.length} save${saves.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        {/* Travel Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse" />
            ))}
          </div>
        ) : saves.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-800 font-medium text-lg mb-4">No saves found matching your filters</p>
            <button
              onClick={() => {
                setFilters({});
                setSearchQuery('');
              }}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {saves.map((save) => (
              <TravelCard key={save._id} save={save} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      }
    >
      <ExplorePageContent />
    </Suspense>
  );
}
