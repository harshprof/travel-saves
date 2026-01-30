import { Types } from 'mongoose';

/**
 * Input type for creating a new travel save
 * (Used in API requests and validation)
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
 * Complete travel save document with MongoDB fields
 * (Used when returning data from database)
 */
export interface TravelSaveDocument extends TravelSaveInput {
  _id: Types.ObjectId | string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Partial update type for updating existing saves
 */
export type TravelSaveUpdate = Partial<TravelSaveInput>;

/**
 * Filter options for querying travel saves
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
 * API Response wrapper types
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Pagination options
 */
export interface PaginationOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

/**
 * Image upload result
 */
export interface ImageUploadResult {
  url: string;
  publicId: string;
  format: string;
  width: number;
  height: number;
}

/**
 * Search query options
 */
export interface SearchOptions {
  query: string;
  filters?: TravelSaveFilters;
  limit?: number;
}

/**
 * Statistics/Analytics types
 */
export interface TravelStats {
  totalSaves: number;
  visitedCount: number;
  unvisitedCount: number;
  categoryCounts: Record<string, number>;
  topCities: Array<{ city: string; count: number }>;
  topStates: Array<{ state: string; count: number }>;
  averageRating: number;
  totalBudget: number;
}

/**
 * Seasonal recommendations
 */
export interface SeasonalRecommendation {
  month: string;
  saves: TravelSaveDocument[];
  count: number;
}
