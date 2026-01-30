import { TravelSaveInput, TravelSaveDocument, TravelSaveFilters } from '../types/travel';

const API_BASE = '/api';

/**
 * Fetch all travel saves with optional filters
 */
export async function fetchAllSaves(filters?: TravelSaveFilters): Promise<TravelSaveDocument[]> {
  try {
    const params = new URLSearchParams();

    if (filters?.category) params.append('category', filters.category);
    if (filters?.city) params.append('city', filters.city);
    if (filters?.state) params.append('state', filters.state);
    if (filters?.visited !== undefined) params.append('visited', String(filters.visited));
    if (filters?.month) params.append('month', filters.month);
    if (filters?.tags?.length) params.append('tags', filters.tags.join(','));

    const url = `${API_BASE}/saves${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);

    if (!response.ok) {
      let errorMsg = `Failed to fetch saves: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to fetch saves';
    console.error('❌ Error fetching saves:', errorMsg);
    throw error;
  }
}

/**
 * Fetch a single travel save by ID
 */
export async function fetchSaveById(id: string): Promise<TravelSaveDocument> {
  try {
    const response = await fetch(`${API_BASE}/saves/${id}`);

    if (!response.ok) {
      let errorMsg = `Failed to fetch save: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to fetch save';
    console.error('❌ Error fetching save:', errorMsg);
    throw error;
  }
}

/**
 * Create a new travel save
 */
export async function createSave(data: TravelSaveInput): Promise<TravelSaveDocument> {
  try {
    const response = await fetch(`${API_BASE}/saves`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMsg = `Failed to create save: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
        if (errorData.errors) {
          errorMsg += ` - ${JSON.stringify(errorData.errors)}`;
        }
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to create save';
    console.error('❌ Error creating save:', errorMsg);
    throw error;
  }
}

/**
 * Update a travel save
 */
export async function updateSave(
  id: string,
  updatedFields: Partial<TravelSaveInput>
): Promise<TravelSaveDocument> {
  try {
    const response = await fetch(`${API_BASE}/saves/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedFields),
    });

    if (!response.ok) {
      let errorMsg = `Failed to update save: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to update save';
    console.error('❌ Error updating save:', errorMsg);
    throw error;
  }
}

/**
 * Delete a travel save
 */
export async function deleteSave(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/saves/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      let errorMsg = `Failed to delete save: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to delete save';
    console.error('❌ Error deleting save:', errorMsg);
    throw error;
  }
}

/**
 * Search saves by text query
 */
export async function searchSaves(query: string): Promise<TravelSaveDocument[]> {
  try {
    const params = new URLSearchParams({ q: query });
    const response = await fetch(`${API_BASE}/saves?${params.toString()}`);

    if (!response.ok) {
      let errorMsg = `Failed to search saves: ${response.statusText} (${response.status})`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // Response is not JSON, use default error message
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to search saves';
    console.error('❌ Error searching saves:', errorMsg);
    throw error;
  }
}
