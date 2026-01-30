import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITravelSave extends Document {
  category: 'itinerary' | 'cafe' | 'restaurant' | 'place' | 'hidden-gem' | 'seasonal';
  title: string;
  city: string;
  state: string;
  cuisine?: string;
  tags: string[];
  bestMonths: string[];
  durationDays?: number;
  budget?: number;
  visited: boolean;
  rating?: number;
  notes?: string;
  instaLink?: string;
  mapsLink?: string;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const travelSaveSchema = new Schema<ITravelSave>(
  {
    category: {
      type: String,
      enum: ['itinerary', 'cafe', 'restaurant', 'place', 'hidden-gem', 'seasonal'],
      required: [true, 'Category is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      index: true,
    },
    state: {
      type: String,
      required: [true, 'State/Region is required'],
      trim: true,
      index: true,
    },
    cuisine: {
      type: String,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    bestMonths: {
      type: [String],
      default: [],
      enum: [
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
      ],
    },
    durationDays: {
      type: Number,
      min: 1,
    },
    budget: {
      type: Number,
      min: 0,
    },
    visited: {
      type: Boolean,
      default: false,
      index: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    notes: {
      type: String,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
    },
    instaLink: {
      type: String,
      match: [/^https?:\/\//, 'Please provide a valid URL'],
    },
    mapsLink: {
      type: String,
      match: [/^https?:\/\//, 'Please provide a valid URL'],
    },
    imageUrl: {
      type: String,
      match: [/^https?:\/\//, 'Please provide a valid URL'],
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for better query performance
travelSaveSchema.index({ city: 1, state: 1 });
travelSaveSchema.index({ tags: 1 });
travelSaveSchema.index({ visited: 1 });
travelSaveSchema.index({ createdAt: -1 });

// Prevent model recompilation in development
let TravelSave: Model<ITravelSave>;

if (mongoose.models.TravelSave) {
  TravelSave = mongoose.model<ITravelSave>('TravelSave');
} else {
  TravelSave = mongoose.model<ITravelSave>('TravelSave', travelSaveSchema);
}

export default TravelSave;
