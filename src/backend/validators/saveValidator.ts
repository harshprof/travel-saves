import { ITravelSave } from '../models/TravelSave';

const VALID_CATEGORIES = ['itinerary', 'cafe', 'restaurant', 'place', 'hidden-gem', 'seasonal'];

const VALID_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

interface ValidationError {
  field: string;
  message: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * Validate travel save input data
 */
export function validateSaveInput(data: Partial<ITravelSave>): ValidationResult {
  const errors: ValidationError[] = [];

  // Required fields validation
  if (!data.title || data.title.trim() === '') {
    errors.push({ field: 'title', message: 'Title is required' });
  } else if (data.title.length > 200) {
    errors.push({ field: 'title', message: 'Title cannot exceed 200 characters' });
  }

  if (!data.category) {
    errors.push({ field: 'category', message: 'Category is required' });
  } else if (!VALID_CATEGORIES.includes(data.category)) {
    errors.push({
      field: 'category',
      message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}`,
    });
  }

  if (!data.city || data.city.trim() === '') {
    errors.push({ field: 'city', message: 'City is required' });
  }

  if (!data.state || data.state.trim() === '') {
    errors.push({ field: 'state', message: 'State/Region is required' });
  }

  // Optional field validation
  if (data.durationDays !== undefined) {
    if (typeof data.durationDays !== 'number' || data.durationDays < 1) {
      errors.push({ field: 'durationDays', message: 'Duration must be a positive number' });
    }
  }

  if (data.budget !== undefined) {
    if (typeof data.budget !== 'number' || data.budget < 0) {
      errors.push({ field: 'budget', message: 'Budget must be a non-negative number' });
    }
  }

  if (data.rating !== undefined) {
    if (typeof data.rating !== 'number' || data.rating < 1 || data.rating > 5) {
      errors.push({ field: 'rating', message: 'Rating must be between 1 and 5' });
    }
  }

  if (data.notes && data.notes.length > 2000) {
    errors.push({ field: 'notes', message: 'Notes cannot exceed 2000 characters' });
  }

  // Validate URLs if provided
  if (data.instaLink && !isValidUrl(data.instaLink)) {
    errors.push({ field: 'instaLink', message: 'Instagram link must be a valid URL' });
  }

  if (data.mapsLink && !isValidUrl(data.mapsLink)) {
    errors.push({ field: 'mapsLink', message: 'Maps link must be a valid URL' });
  }

  if (data.imageUrl && !isValidUrl(data.imageUrl)) {
    errors.push({ field: 'imageUrl', message: 'Image URL must be a valid URL' });
  }

  // Validate bestMonths array
  if (data.bestMonths && Array.isArray(data.bestMonths)) {
    const invalidMonths = data.bestMonths.filter((month) => !VALID_MONTHS.includes(month));
    if (invalidMonths.length > 0) {
      errors.push({
        field: 'bestMonths',
        message: `Invalid months: ${invalidMonths.join(', ')}. Must be full month names.`,
      });
    }
  }

  // Validate tags array
  if (data.tags && !Array.isArray(data.tags)) {
    errors.push({ field: 'tags', message: 'Tags must be an array' });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate URL format
 */
function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validate update data (partial validation, doesn't require all fields)
 */
export function validateUpdateInput(data: Partial<ITravelSave>): ValidationResult {
  const errors: ValidationError[] = [];

  // Only validate fields that are present
  if (data.title !== undefined) {
    if (data.title.trim() === '') {
      errors.push({ field: 'title', message: 'Title cannot be empty' });
    } else if (data.title.length > 200) {
      errors.push({ field: 'title', message: 'Title cannot exceed 200 characters' });
    }
  }

  if (data.category !== undefined && !VALID_CATEGORIES.includes(data.category)) {
    errors.push({
      field: 'category',
      message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}`,
    });
  }

  if (data.durationDays !== undefined) {
    if (typeof data.durationDays !== 'number' || data.durationDays < 1) {
      errors.push({ field: 'durationDays', message: 'Duration must be a positive number' });
    }
  }

  if (data.budget !== undefined) {
    if (typeof data.budget !== 'number' || data.budget < 0) {
      errors.push({ field: 'budget', message: 'Budget must be a non-negative number' });
    }
  }

  if (data.rating !== undefined) {
    if (typeof data.rating !== 'number' || data.rating < 1 || data.rating > 5) {
      errors.push({ field: 'rating', message: 'Rating must be between 1 and 5' });
    }
  }

  if (data.notes !== undefined && data.notes.length > 2000) {
    errors.push({ field: 'notes', message: 'Notes cannot exceed 2000 characters' });
  }

  if (data.instaLink !== undefined && !isValidUrl(data.instaLink)) {
    errors.push({ field: 'instaLink', message: 'Instagram link must be a valid URL' });
  }

  if (data.mapsLink !== undefined && !isValidUrl(data.mapsLink)) {
    errors.push({ field: 'mapsLink', message: 'Maps link must be a valid URL' });
  }

  if (data.imageUrl !== undefined && !isValidUrl(data.imageUrl)) {
    errors.push({ field: 'imageUrl', message: 'Image URL must be a valid URL' });
  }

  if (data.bestMonths !== undefined && Array.isArray(data.bestMonths)) {
    const invalidMonths = data.bestMonths.filter((month) => !VALID_MONTHS.includes(month));
    if (invalidMonths.length > 0) {
      errors.push({
        field: 'bestMonths',
        message: `Invalid months: ${invalidMonths.join(', ')}`,
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
