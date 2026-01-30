import { NextRequest } from 'next/server';
import { getAllSaves, createSave } from '@/backend/services/saveService';
import { validateSaveInput } from '@/backend/validators/saveValidator';
import { handleApiError, successResponse, errorResponse } from '@/backend/utils/apiErrorHandler';

/**
 * GET /api/saves
 * Fetch all travel saves with optional filters
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Extract filter parameters
    const filters: any = {};

    const category = searchParams.get('category');
    const city = searchParams.get('city');
    const state = searchParams.get('state');
    const visited = searchParams.get('visited');
    const month = searchParams.get('month');
    const tags = searchParams.get('tags');

    if (category) filters.category = category;
    if (city) filters.city = city;
    if (state) filters.state = state;
    if (visited !== null) filters.visited = visited === 'true';
    if (month) filters.month = month;
    if (tags) filters.tags = tags.split(',');

    const saves = await getAllSaves(filters);

    return successResponse(saves, 'Travel saves fetched successfully', 200);
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * POST /api/saves
 * Create a new travel save
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = validateSaveInput(body);
    if (!validation.isValid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Create the save
    const newSave = await createSave(body);

    return successResponse(newSave, 'Travel save created successfully', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
