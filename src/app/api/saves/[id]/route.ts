import { NextRequest } from 'next/server';
import { getSaveById, updateSave, deleteSave } from '@/backend/services/saveService';
import { validateUpdateInput } from '@/backend/validators/saveValidator';
import { handleApiError, successResponse, errorResponse } from '@/backend/utils/apiErrorHandler';

/**
 * GET /api/saves/[id]
 * Fetch a single travel save by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const save = await getSaveById(id);

    if (!save) {
      return errorResponse('Travel save not found', 404);
    }

    return successResponse(save, 'Travel save fetched successfully', 200);
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * PUT /api/saves/[id]
 * Update a travel save
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Validate update input
    const validation = validateUpdateInput(body);
    if (!validation.isValid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    const updatedSave = await updateSave(id, body);

    if (!updatedSave) {
      return errorResponse('Travel save not found', 404);
    }

    return successResponse(updatedSave, 'Travel save updated successfully', 200);
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * DELETE /api/saves/[id]
 * Delete a travel save permanently
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const deleted = await deleteSave(id);

    if (!deleted) {
      return errorResponse('Travel save not found', 404);
    }

    return successResponse(null, 'Travel save deleted successfully', 200);
  } catch (error) {
    return handleApiError(error);
  }
}
