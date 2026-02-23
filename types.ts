// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
}

// Select dropdown value structure
export interface SelectDropdownValue {
  key: string;
  value: string;
}

// File metafield structure
export interface CosmicFile {
  url: string;
  imgix_url: string;
}

// Cleaning Task type
export interface CleaningTask extends CosmicObject {
  metadata: {
    task_name: string;
    description: string;
    icon?: string;
    time_needed: SelectDropdownValue;
    difficulty: TaskDifficulty;
    points: number;
    tips?: string;
    task_image?: CosmicFile;
  };
}

// Reward type
export interface Reward extends CosmicObject {
  metadata: {
    reward_name: string;
    description: string;
    icon?: string;
    points_required: number;
    reward_image?: CosmicFile;
  };
}

// Exact difficulty values from content model
export type TaskDifficulty = 'Easy Peasy 🟢' | 'Medium 🟡' | 'Challenge 🟠';

// Time needed keys from content model
export type TimeNeededKey = '2min' | '5min' | '10min' | '15min';

// Cosmic API response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip?: number;
}

// Helper to check if error has status
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}