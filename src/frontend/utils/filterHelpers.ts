import { TravelSaveFilters } from '../types/travel';

/**
 * Build URL query string from filters
 */
export function buildFilterQuery(filters: TravelSaveFilters): string {
  const params = new URLSearchParams();

  if (filters.category) params.append('category', filters.category);
  if (filters.city) params.append('city', filters.city);
  if (filters.state) params.append('state', filters.state);
  if (filters.visited !== undefined) params.append('visited', String(filters.visited));
  if (filters.month) params.append('month', filters.month);
  if (filters.tags?.length) params.append('tags', filters.tags.join(','));

  const queryString = params.toString();
  return queryString ? '?' + queryString : '';
}

/**
 * Apply filters to an array of saves (frontend filtering)
 * Useful for further refinement of already-fetched data
 */
export function applyFrontendFilters<T extends any>(
  data: T[],
  filters: TravelSaveFilters,
  dataMapper?: (item: T) => any
): T[] {
  return data.filter((item) => {
    const mappedItem = dataMapper ? dataMapper(item) : item;

    if (filters.visited !== undefined && mappedItem.visited !== filters.visited) {
      return false;
    }

    if (filters.minRating !== undefined && mappedItem.rating < filters.minRating) {
      return false;
    }

    if (filters.durationDays && mappedItem.durationDays !== filters.durationDays) {
      return false;
    }

    return true;
  });
}

/**
 * Get display-friendly filter label
 */
export function getFilterLabel(key: string, value: any): string {
  const labels: Record<string, string> = {
    category: `Category: ${value}`,
    city: `City: ${value}`,
    state: `Region: ${value}`,
    visited: value ? 'Visited' : 'Not Visited',
    month: `Month: ${value}`,
  };

  return labels[key] || `${key}: ${value}`;
}
