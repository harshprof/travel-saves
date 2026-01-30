/**
 * Frontend Travel Save Document type
 */
export interface TravelSaveDocument {
  _id: string;
  category: 'itinerary' | 'cafe' | 'restaurant' | 'place' | 'hidden-gem' | 'seasonal';
  title: string;
  city: string;
  state: string;
  cuisine?: string;
  tags?: string[];
  bestMonths?: string[];
  durationDays?: number;
  budget?: number;
  visited?: boolean;
  rating?: number;
  notes?: string;
  instaLink?: string;
  mapsLink?: string;
  imageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Frontend Travel Save type (alias for consistency)
 */
export type TravelSave = TravelSaveDocument;

/**
 * Input type for creating/updating saves
 */
export interface TravelSaveInput {
  category: 'itinerary' | 'cafe' | 'restaurant' | 'place' | 'hidden-gem' | 'seasonal';
  title: string;
  city: string;
  state: string;
  cuisine?: string;
  tags?: string[];
  bestMonths?: string[];
  durationDays?: number;
  budget?: number;
  visited?: boolean;
  rating?: number;
  notes?: string;
  instaLink?: string;
  mapsLink?: string;
  imageUrl?: string;
}

/**
 * Filter parameters for searching/filtering saves
 */
export interface TravelSaveFilters {
  category?: string;
  city?: string;
  state?: string;
  visited?: boolean;
  tags?: string[];
  month?: string;
  minBudget?: number;
  maxBudget?: number;
  minRating?: number;
  durationDays?: number;
}

/**
 * Search history item
 */
export interface SearchHistoryItem {
  query: string;
  filters?: TravelSaveFilters;
  timestamp: number;
}