import Link from 'next/link';
import type { CleaningTask } from '@/types';
import DifficultyBadge from '@/components/DifficultyBadge';

interface TaskCardProps {
  task: CleaningTask;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { metadata } = task;

  if (!metadata) {
    return null;
  }

  const imageUrl = metadata.task_image?.imgix_url;

  return (
    <Link href={`/tasks/${task.slug}`} className="block group">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card card-hover overflow-hidden h-full">
        {/* Image */}
        {imageUrl && (
          <div className="relative h-40 sm:h-48 overflow-hidden">
            <img
              src={`${imageUrl}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={metadata.task_name}
              width={300}
              height={200}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Points badge */}
            <div className="absolute top-3 right-3 bg-brand-yellow text-white font-bold text-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              ⭐ {metadata.points}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-4 sm:p-5">
          {/* Icon and title */}
          <div className="flex items-start gap-3 mb-3">
            {metadata.icon && (
              <span className="text-2xl sm:text-3xl flex-shrink-0">{metadata.icon}</span>
            )}
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-purple transition-colors truncate">
                {metadata.task_name}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                ⏱️ {metadata.time_needed?.value || 'Quick'}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
            {metadata.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <DifficultyBadge difficulty={metadata.difficulty} size="sm" />
            {!imageUrl && (
              <span className="text-brand-yellow font-bold text-sm flex items-center gap-1">
                ⭐ {metadata.points} stars
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}