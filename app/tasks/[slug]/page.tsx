// app/tasks/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { getCleaningTaskBySlug, getCleaningTasks } from '@/lib/cosmic';
import DifficultyBadge from '@/components/DifficultyBadge';
import TaskChecklist from '@/components/TaskChecklist';
import StarCounter from '@/components/StarCounter';

interface TaskPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TaskPageProps): Promise<Metadata> {
  const { slug } = await params;
  const task = await getCleaningTaskBySlug(slug);

  if (!task) {
    return { title: 'Task Not Found' };
  }

  return {
    title: `${task.metadata?.task_name || task.title} | Kate's Cleanup Routine`,
    description: task.metadata?.description || 'A cleaning task for kids',
  };
}

export async function generateStaticParams() {
  const tasks = await getCleaningTasks();
  return tasks.map((task) => ({ slug: task.slug }));
}

export default async function TaskDetailPage({ params }: TaskPageProps) {
  const { slug } = await params;
  const task = await getCleaningTaskBySlug(slug);

  if (!task || !task.metadata) {
    notFound();
  }

  const { metadata } = task;
  const imageUrl = metadata.task_image?.imgix_url;

  return (
    <div>
      {/* Hero Image */}
      {imageUrl && (
        <div className="relative h-48 sm:h-64 lg:h-80 overflow-hidden">
          <img
            src={`${imageUrl}?w=1400&h=600&fit=crop&auto=format,compress`}
            alt={metadata.task_name}
            width={700}
            height={300}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
            <div className="max-w-6xl mx-auto">
              <Link
                href="/tasks"
                className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium mb-2 transition-colors"
              >
                ← Back to Tasks
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Back link (if no image) */}
        {!imageUrl && (
          <Link
            href="/tasks"
            className="inline-flex items-center gap-1 text-brand-purple hover:underline text-sm font-medium mb-6"
          >
            ← Back to Tasks
          </Link>
        )}

        {/* Star counter */}
        <div className="mb-6">
          <StarCounter size="sm" />
        </div>

        {/* Task Header */}
        <div className="flex items-start gap-4 mb-6">
          {metadata.icon && (
            <span className="text-4xl sm:text-5xl flex-shrink-0">{metadata.icon}</span>
          )}
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
              {metadata.task_name}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <DifficultyBadge difficulty={metadata.difficulty} size="md" />
              <span className="text-gray-500 font-medium text-sm flex items-center gap-1">
                ⏱️ {metadata.time_needed?.value || 'Quick'}
              </span>
              <span className="text-yellow-600 font-bold text-sm flex items-center gap-1">
                ⭐ {metadata.points} stars
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-purple-50 rounded-2xl p-5 sm:p-6 mb-8">
          <p className="text-gray-700 text-lg leading-relaxed">
            {metadata.description}
          </p>
        </div>

        {/* Complete Task Button */}
        <div className="mb-8">
          <TaskChecklist task={task} />
        </div>

        {/* Tips Section */}
        {metadata.tips && (
          <div className="bg-yellow-50 rounded-2xl p-5 sm:p-6 border-2 border-yellow-200">
            <div className="prose prose-sm sm:prose max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900">
              <ReactMarkdown>{metadata.tips}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <Link
            href="/tasks"
            className="inline-flex items-center gap-2 gradient-bg text-white font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-fun"
          >
            🧹 See More Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}