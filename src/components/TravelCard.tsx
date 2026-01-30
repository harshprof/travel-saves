'use client';

import { TravelSave } from '@/frontend/types/travel';
import Badge from './Badge';
import Link from 'next/link';
import { useState } from 'react';
import { updateSave, deleteSave } from '@/frontend/api/saveApi';

interface TravelCardProps {
  save: TravelSave;
  onUpdate?: (updatedSave: TravelSave) => void;
  onDelete?: (saveId: string) => void;
}

export default function TravelCard({ save, onUpdate, onDelete }: TravelCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleToggleVisited = async () => {
    setIsLoading(true);
    try {
      const updated = await updateSave(save._id as string, {
        visited: !save.visited,
      });
      onUpdate?.(updated);
    } catch (error) {
      console.error('Failed to update visited status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this save?')) return;

    setIsLoading(true);
    try {
      await deleteSave(save._id as string);
      onDelete?.(save._id as string);
    } catch (error) {
      console.error('Failed to delete:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Link href={`/place/${save._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group cursor-pointer">
        {/* Image Container */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          {save.imageUrl ? (
            <img
              src={save.imageUrl}
              alt={save.title}
              className="w-full h-full object-cover group-hover:scale-105 transition"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-300 to-gray-400">
              <span className="text-4xl">📍</span>
            </div>
          )}

          {/* Visited Badge */}
          {save.visited && (
            <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              ✓ Visited
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-2 left-2">
            <Badge variant="category" value={save.category} />
          </div>
        </div>

        {/* Content */}
        <div className="p-4" onClick={(e) => e.preventDefault()}>
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">{save.title}</h3>
          <p className="text-sm text-gray-800 font-medium mb-2">
            📍 {save.city}, {save.state}
          </p>

          {/* Tags */}
          {save.tags && save.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {save.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="tag" value={tag} />
              ))}
              {save.tags.length > 2 && (
                <span className="text-xs text-gray-700 font-medium">+{save.tags.length - 2} more</span>
              )}
            </div>
          )}

          {/* Rating */}
          {save.rating && (
            <p className="text-sm text-gray-900 font-medium mb-3">
              {'⭐'.repeat(save.rating)} {save.rating}/5
            </p>
          )}

          {/* Quick Actions */}
          <div className="flex gap-2 pt-2 border-t">
            <button
              onClick={(e) => {
                e.preventDefault();
                handleToggleVisited();
              }}
              disabled={isLoading}
              className="flex-1 px-3 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition disabled:opacity-50"
            >
              {save.visited ? '✗ Mark Unvisited' : '✓ Mark Visited'}
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={isLoading}
              className="px-3 py-1 text-xs font-medium bg-red-50 text-red-600 rounded hover:bg-red-100 transition disabled:opacity-50"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
