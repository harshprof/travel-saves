const API_BASE = '/api';

export interface UploadResponse {
  success: boolean;
  data: {
    imageUrl: string;
  };
}

/**
 * Upload an image to Cloudinary
 * Returns the secure URL of the uploaded image
 */
export async function uploadImage(file: File): Promise<string> {
  try {
    // Validate file
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      throw new Error('Invalid file type. Only JPEG, PNG, and WebP are supported.');
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new Error('File size exceeds 10MB limit');
    }

    // Prepare form data
    const formData = new FormData();
    formData.append('file', file);

    // Upload to backend
    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to upload image');
    }

    const result: UploadResponse = await response.json();
    return result.data.imageUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
}
