import type { Metadata } from 'next';
import { getCleaningTasks } from '@/lib/cosmic';
import TaskCard from '@/components/TaskCard';
import StarCounter from '@/components/StarCounter';

export const metadata: Metadata = {
  title: "Cleaning Tasks | Kate's Cleanup Routine",
  description: 'Browse all the fun cleaning tasks and earn stars!',
};

export default async function TasksPage() {
  const tasks = await getCleaningTasks();

  // Group tasks by difficulty
  const easyTasks = tasks.filter((t) => t.metadata?.difficulty === 'Easy Peasy 🟢');
  const mediumTasks = tasks.filter((t) => t.metadata?.difficulty === 'Medium 🟡');
  const challengeTasks = tasks.filter((t) => t.metadata?.difficulty === 'Challenge 🟠');

  const difficultyGroups = [
    { label: 'Easy Peasy 🟢', tasks: easyTasks, color: 'bg-green-50 border-green-200' },
    { label: 'Medium 🟡', tasks: mediumTasks, color: 'bg-yellow-50 border-yellow-200' },
    { label: 'Challenge 🟠', tasks: challengeTasks, color: 'bg-orange-50 border-orange-200' },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="gradient-bg-soft py-10 sm:py-14 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3">
            🧹 Cleaning Tasks
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-6">
            Pick a task, do your best, and earn stars! Start with the easy ones to warm up. 💪
          </p>
          <StarCounter size="md" />
        </div>
      </section>

      {/* Tasks by Difficulty */}
      <section className="py-10 sm:py-14 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {difficultyGroups.map((group) => {
            if (!group.tasks || group.tasks.length === 0) {
              return null;
            }

            return (
              <div key={group.label}>
                <div className={`inline-flex items-center px-5 py-2 rounded-full border-2 font-bold text-lg mb-6 ${group.color}`}>
                  {group.label}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              </div>
            );
          })}

          {tasks.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🧹</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No tasks yet!</h3>
              <p className="text-gray-500">Check back soon for fun cleaning tasks.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}