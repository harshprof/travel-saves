'use client';

import { useState } from 'react';
import { TravelSaveFilters } from '@/frontend/types/travel';
import { saveFormConfig } from '@/frontend/forms/saveFormConfig';
import { INDIAN_STATES } from '@/backend/config/constants';

interface FilterBarProps {
  onFiltersChange: (filters: TravelSaveFilters) => void;
}

export default function FilterBar({ onFiltersChange }: FilterBarProps) {
  const [filters, setFilters] = useState<TravelSaveFilters>({});
  const [expanded, setExpanded] = useState(false);

  const handleFilterChange = (key: keyof TravelSaveFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    if (!value) {
      delete newFilters[key];
    }
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFiltersChange({});
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-gray-900">Filters</h3>
        <button
          onClick={() => setExpanded(!expanded)}
          className="md:hidden text-gray-700 hover:text-gray-900"
        >
          {expanded ? '▼' : '▶'}
        </button>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 ${expanded ? '' : 'hidden md:grid'}`}>
        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
          <select
            value={filters.category || ''}
            onChange={(e) => handleFilterChange('category', e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Categories</option>
            {saveFormConfig.categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* State */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">State</label>
          <select
            value={filters.state || ''}
            onChange={(e) => handleFilterChange('state', e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All States</option>
            {INDIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Month */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Best Month</label>
          <select
            value={filters.month || ''}
            onChange={(e) => handleFilterChange('month', e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Months</option>
            {saveFormConfig.months.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>

        {/* Visited Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={filters.visited === undefined ? '' : String(filters.visited)}
            onChange={(e) => {
              if (e.target.value === '') {
                handleFilterChange('visited', undefined);
              } else {
                handleFilterChange('visited', e.target.value === 'true');
              }
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All</option>
            <option value="true">Visited</option>
            <option value="false">Not Visited</option>
          </select>
        </div>

        {/* Clear Filters */}
        <div className="flex items-end">
          <button
            onClick={clearFilters}
            className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {Object.keys(filters).length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <p className="text-sm text-gray-600 mb-2">Active filters:</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => (
              <span key={key} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                {key}: {String(value)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
