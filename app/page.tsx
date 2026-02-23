import Link from 'next/link';
import { getCleaningTasks, getRewards } from '@/lib/cosmic';
import TaskCard from '@/components/TaskCard';
import RewardCard from '@/components/RewardCard';
import StarCounter from '@/components/StarCounter';

export default async function HomePage() {
  const [tasks, rewards] = await Promise.all([
    getCleaningTasks(),
    getRewards(),
  ]);

  // Get first 3 tasks and first 3 rewards for the homepage
  const featuredTasks = tasks.slice(0, 3);
  const featuredRewards = rewards.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg-soft py-12 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <span className="text-5xl sm:text-7xl animate-float inline-block">✨</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4 text-balance">
            Keep Your Room{' '}
            <span className="gradient-text">Sparkly Clean!</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Complete fun cleaning tasks, earn stars ⭐, and unlock awesome rewards! 🏆
            Your room will look amazing!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="/tasks"
              className="gradient-bg text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-fun hover:shadow-fun-lg transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              🧹 Start Cleaning!
            </Link>
            <Link
              href="/rewards"
              className="bg-white text-brand-purple font-bold text-lg px-8 py-4 rounded-2xl shadow-card hover:shadow-card-hover transition-all hover:scale-105 border-2 border-purple-100 inline-flex items-center gap-2"
            >
              🏆 See Rewards
            </Link>
          </div>

          <StarCounter size="lg" />
        </div>
      </section>

      {/* How it Works */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10">
            How It Works 🤔
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center p-6 rounded-2xl bg-purple-50">
              <div className="text-4xl sm:text-5xl mb-4">1️⃣</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Pick a Task</h3>
              <p className="text-gray-600 text-sm">
                Choose a cleaning task from the list. Start with easy ones!
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-pink-50">
              <div className="text-4xl sm:text-5xl mb-4">2️⃣</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Do the Task</h3>
              <p className="text-gray-600 text-sm">
                Follow the pro tips and clean like a champion! 💪
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-yellow-50">
              <div className="text-4xl sm:text-5xl mb-4">3️⃣</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Earn Stars!</h3>
              <p className="text-gray-600 text-sm">
                Mark it done and collect stars ⭐ to unlock rewards!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tasks */}
      {featuredTasks.length > 0 && (
        <section className="py-12 sm:py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                🧹 Today&apos;s Tasks
              </h2>
              <Link
                href="/tasks"
                className="text-brand-purple font-semibold hover:underline text-sm sm:text-base"
              >
                See all tasks →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Rewards */}
      {featuredRewards.length > 0 && (
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                🏆 Rewards to Unlock
              </h2>
              <Link
                href="/rewards"
                className="text-brand-purple font-semibold hover:underline text-sm sm:text-base"
              >
                See all rewards →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRewards.map((reward) => (
                <RewardCard key={reward.id} reward={reward} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Motivational CTA */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center gradient-bg rounded-3xl p-8 sm:p-12 text-white shadow-fun-lg">
          <div className="text-4xl sm:text-5xl mb-4">💪</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            You Can Do It!
          </h2>
          <p className="text-white/90 text-lg mb-6">
            A clean room means more space to play, better sleep, and happy parents.
            Every small task makes a big difference!
          </p>
          <Link
            href="/tasks"
            className="inline-flex items-center gap-2 bg-white text-brand-purple font-bold text-lg px-8 py-4 rounded-2xl hover:scale-105 transition-transform"
          >
            🚀 Let&apos;s Get Started!
          </Link>
        </div>
      </section>
    </div>
  );
}