'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { fetchSaveById, updateSave, deleteSave } from '@/frontend/api/saveApi';
import Badge from '@/components/Badge';
import { TravelSave } from '@/frontend/types/travel';
import { saveRecentlyViewedSave } from '@/frontend/utils/localStorage';
import Link from 'next/link';

export default function DetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [save, setSave] = useState<TravelSave | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    loadSave();
  }, [id]);

  const loadSave = async () => {
    try {
      const data = await fetchSaveById(id);
      setSave(data);
      saveRecentlyViewedSave(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load save');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateField = async (field: string, value: any) => {
    if (!save) return;

    setIsUpdating(true);
    try {
      const updated = await updateSave(id, { [field]: value });
      setSave(updated);
      setEditingField(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleToggleVisited = async () => {
    if (!save) return;
    await handleUpdateField('visited', !save.visited);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this save?')) return;

    setIsUpdating(true);
    try {
      await deleteSave(id);
      router.push('/explore');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete');
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!save || error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Travel save not found'}</p>
          <Link href="/explore" className="text-blue-600 hover:text-blue-700 font-medium">
            Go back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Back Button */}
        <div className="mb-8">
          <Link href="/explore" className="text-blue-600 hover:text-blue-700 font-medium mb-4 inline-block">
            ← Back to Explore
          </Link>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Image */}
          {save.imageUrl && (
            <div className="h-96 overflow-hidden">
              <img src={save.imageUrl} alt={save.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Content */}
          <div className="p-8">
            {/* Title & Category */}
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{save.title}</h1>
                <div className="flex gap-2 items-center">
                  <Badge variant="category" value={save.category} />
                  {save.visited && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Visited
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleToggleVisited}
                  disabled={isUpdating}
                  className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition disabled:opacity-50"
                >
                  {save.visited ? '✗ Mark Unvisited' : '✓ Mark Visited'}
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isUpdating}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Location */}
            <div className="mb-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-lg text-gray-800">
                📍 <strong>{save.city}</strong>, {save.state}
              </p>
            </div>

            {/* Grid Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b">
              {/* Duration */}
              {save.durationDays && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Duration</p>
                  <p className="text-lg font-semibold">{save.durationDays} days</p>
                </div>
              )}

              {/* Budget */}
              {save.budget && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Budget</p>
                  <p className="text-lg font-semibold">₹{save.budget?.toLocaleString()}</p>
                </div>
              )}

              {/* Rating */}
              {save.rating && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Rating</p>
                  <p className="text-lg font-semibold">
                    {'⭐'.repeat(save.rating)} {save.rating}/5
                  </p>
                </div>
              )}
            </div>

            {/* Cuisine */}
            {save.cuisine && (
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-2">Cuisine</p>
                <p className="text-lg">{save.cuisine}</p>
              </div>
            )}

            {/* Best Months */}
            {save.bestMonths && save.bestMonths.length > 0 && (
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-3">Best Months</p>
                <div className="flex flex-wrap gap-2">
                  {save.bestMonths.map((month) => (
                    <span key={month} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                      {month}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {save.tags && save.tags.length > 0 && (
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-3">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {save.tags.map((tag) => (
                    <Badge key={tag} variant="tag" value={tag} />
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {save.notes && (
              <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Notes</p>
                <p className="text-gray-800 whitespace-pre-wrap">{save.notes}</p>
              </div>
            )}

            {/* Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {save.instaLink && (
                <a
                  href={save.instaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-4 border border-gray-300 rounded-lg hover:border-pink-500 transition"
                >
                  <span className="text-2xl">📸</span>
                  <span className="text-gray-700 hover:text-pink-600">View on Instagram</span>
                </a>
              )}

              {save.mapsLink && (
                <a
                  href={save.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-4 border border-gray-300 rounded-lg hover:border-red-500 transition"
                >
                  <span className="text-2xl">🗺️</span>
                  <span className="text-gray-700 hover:text-red-600">View on Maps</span>
                </a>
              )}
            </div>

            {/* Metadata */}
            <div className="pt-8 border-t text-sm text-gray-500">
              <p>
                Created: {save.createdAt ? new Date(save.createdAt).toLocaleDateString() : 'N/A'} |
                Updated: {save.updatedAt ? new Date(save.updatedAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
