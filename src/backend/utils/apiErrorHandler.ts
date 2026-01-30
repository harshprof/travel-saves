import { NextResponse } from 'next/server';

export interface ApiError {
  success: false;
  message: string;
  errors?: any[];
  statusCode: number;
}

/**
 * Standard API error response handler
 * Converts various error types into consistent JSON responses
 */
export function handleApiError(error: unknown): NextResponse<ApiError> {
  console.error('API Error:', error);

  // Mongoose validation error
  if (error && typeof error === 'object' && 'name' in error && error.name === 'ValidationError') {
    const validationError = error as any;
    const errors = Object.values(validationError.errors).map((err: any) => ({
      field: err.path,
      message: err.message,
    }));

    return NextResponse.json(
      {
        success: false,
        message: 'Validation failed',
        errors,
        statusCode: 400,
      },
      { status: 400 }
    );
  }

  // Mongoose duplicate key error
  if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
    return NextResponse.json(
      {
        success: false,
        message: 'Duplicate entry found',
        statusCode: 409,
      },
      { status: 409 }
    );
  }

  // Mongoose CastError (invalid ObjectId)
  if (error && typeof error === 'object' && 'name' in error && error.name === 'CastError') {
    return NextResponse.json(
      {
        success: false,
        message: 'Invalid ID format',
        statusCode: 400,
      },
      { status: 400 }
    );
  }

  // Custom Error with message
  if (error instanceof Error) {
    // Check for specific error messages
    if (error.message === 'Invalid ID format') {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
          statusCode: 400,
        },
        { status: 400 }
      );
    }

    if (error.message.includes('not found') || error.message.includes('does not exist')) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
          statusCode: 404,
        },
        { status: 404 }
      );
    }

    // Default error response
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Something went wrong',
        statusCode: 500,
      },
      { status: 500 }
    );
  }

  // Unknown error type
  return NextResponse.json(
    {
      success: false,
      message: 'An unexpected error occurred',
      statusCode: 500,
    },
    { status: 500 }
  );
}

/**
 * Success response helper
 */
export function successResponse<T>(
  data: T,
  message: string = 'Success',
  statusCode: number = 200
): NextResponse {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status: statusCode }
  );
}

/**
 * Error response helper for custom errors
 */
export function errorResponse(
  message: string,
  statusCode: number = 400,
  errors?: any[]
): NextResponse<ApiError> {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
      statusCode,
    },
    { status: statusCode }
  );
}
