import { NextRequest } from 'next/server';
import { uploadImage } from '@/backend/services/uploadService';
import { handleApiError, successResponse, errorResponse } from '@/backend/utils/apiErrorHandler';

/**
 * POST /api/upload
 * Upload an image to Cloudinary and return the URL
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return errorResponse('No file provided', 400);
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return errorResponse(
        'Invalid file type. Only JPEG, PNG, and WebP images are allowed',
        400
      );
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return errorResponse('File size exceeds 10MB limit', 400);
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary
    const imageUrl = await uploadImage(buffer);

    return successResponse(
      { imageUrl },
      'Image uploaded successfully',
      200
    );
  } catch (error) {
    return handleApiError(error);
  }
}
