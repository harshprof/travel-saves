import { SearchHistoryItem, TravelSaveFilters } from '../types/travel';

const STORAGE_KEY = 'travel_saves_search_history';
const MAX_HISTORY = 10;

/**
 * Save a search to history
 */
export function saveSearchHistory(searchQuery: string, filters?: TravelSaveFilters): void {
  try {
    const history = getSearchHistory();

    const newItem: SearchHistoryItem = {
      query: searchQuery,
      filters,
      timestamp: Date.now(),
    };

    // Remove if already exists (to avoid duplicates)
    const filtered = history.filter((item) => item.query !== searchQuery);

    // Add new item at the beginning and limit to MAX_HISTORY
    const updated = [newItem, ...filtered].slice(0, MAX_HISTORY);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving search history:', error);
  }
}

/**
 * Get search history
 */
export function getSearchHistory(): SearchHistoryItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error retrieving search history:', error);
    return [];
  }
}

/**
 * Clear all search history
 */
export function clearSearchHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing search history:', error);
  }
}

/**
 * Remove a specific search from history
 */
export function removeSearchHistoryItem(query: string): void {
  try {
    const history = getSearchHistory();
    const updated = history.filter((item) => item.query !== query);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error removing search history item:', error);
  }
}

/**
 * Get recently saved travel saves from localStorage
 */
export function getRecentlyViewedSaves(): string[] {
  try {
    const stored = localStorage.getItem('travel_saves_recently_viewed');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error retrieving recently viewed:', error);
    return [];
  }
}

/**
 * Save a recently viewed save ID
 */
export function saveRecentlyViewedSave(saveId: string): void {
  try {
    const viewed = getRecentlyViewedSaves();
    const updated = [saveId, ...viewed.filter((id) => id !== saveId)].slice(0, 5);
    localStorage.setItem('travel_saves_recently_viewed', JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving recently viewed:', error);
  }
}
