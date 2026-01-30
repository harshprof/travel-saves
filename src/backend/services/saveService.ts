import TravelSave, { ITravelSave } from '../models/TravelSave';
import { connectDB } from '../db/mongodb';
import mongoose from 'mongoose';

/**
 * Create a new travel save
 */
export async function createSave(data: Partial<ITravelSave>): Promise<ITravelSave> {
  await connectDB();
  
  const newSave = new TravelSave(data);
  const savedSave = await newSave.save();
  
  return savedSave.toObject();
}

/**
 * Get all travel saves, sorted by newest first
 */
export async function getAllSaves(filters?: {
  category?: string;
  city?: string;
  state?: string;
  visited?: boolean;
  tags?: string[];
  month?: string;
}): Promise<ITravelSave[]> {
  await connectDB();
  
  const query: any = {};
  
  // Apply filters if provided
  if (filters) {
    if (filters.category) {
      query.category = filters.category;
    }
    if (filters.city) {
      query.city = { $regex: filters.city, $options: 'i' };
    }
    if (filters.state) {
      query.state = { $regex: filters.state, $options: 'i' };
    }
    if (filters.visited !== undefined) {
      query.visited = filters.visited;
    }
    if (filters.tags && filters.tags.length > 0) {
      query.tags = { $in: filters.tags };
    }
    if (filters.month) {
      query.bestMonths = { $in: [filters.month] };
    }
  }
  
  const saves = await TravelSave.find(query).sort({ createdAt: -1 });
  
  return saves.map(save => save.toObject());
}

/**
 * Get a single travel save by ID
 */
export async function getSaveById(id: string): Promise<ITravelSave | null> {
  await connectDB();
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid ID format');
  }
  
  const save = await TravelSave.findById(id);
  
  return save ? save.toObject() : null;
}

/**
 * Update a travel save
 */
export async function updateSave(
  id: string,
  updatedData: Partial<ITravelSave>
): Promise<ITravelSave | null> {
  await connectDB();
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid ID format');
  }
  
  const updatedSave = await TravelSave.findByIdAndUpdate(
    id,
    { $set: updatedData },
    { new: true, runValidators: true }
  );
  
  return updatedSave ? updatedSave.toObject() : null;
}

/**
 * Delete a travel save permanently
 */
export async function deleteSave(id: string): Promise<boolean> {
  await connectDB();
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid ID format');
  }
  
  const result = await TravelSave.findByIdAndDelete(id);
  
  return result !== null;
}

/**
 * Search saves by text (title, notes, tags)
 */
export async function searchSaves(searchText: string): Promise<ITravelSave[]> {
  await connectDB();
  
  const saves = await TravelSave.find({
    $or: [
      { title: { $regex: searchText, $options: 'i' } },
      { notes: { $regex: searchText, $options: 'i' } },
      { tags: { $regex: searchText, $options: 'i' } },
      { city: { $regex: searchText, $options: 'i' } },
    ],
  })
    .sort({ createdAt: -1 });
  
  return saves.map(save => save.toObject());
}
