import { createBucketClient } from '@cosmicjs/sdk';
import type { CleaningTask, Reward } from '@/types';
import { hasStatus } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

export async function getCleaningTasks(): Promise<CleaningTask[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'cleaning-tasks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    const tasks = response.objects as CleaningTask[];

    // Sort by points (ascending) — easy tasks first
    return tasks.sort((a, b) => {
      const pointsA = a.metadata?.points ?? 0;
      const pointsB = b.metadata?.points ?? 0;
      return pointsA - pointsB;
    });
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch cleaning tasks');
  }
}

export async function getCleaningTaskBySlug(slug: string): Promise<CleaningTask | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'cleaning-tasks',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.object as CleaningTask;
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch cleaning task');
  }
}

export async function getRewards(): Promise<Reward[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'rewards' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    const rewards = response.objects as Reward[];

    // Sort by points required (ascending)
    return rewards.sort((a, b) => {
      const pointsA = a.metadata?.points_required ?? 0;
      const pointsB = b.metadata?.points_required ?? 0;
      return pointsA - pointsB;
    });
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch rewards');
  }
}