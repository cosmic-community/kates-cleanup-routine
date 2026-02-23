import type { Metadata } from 'next';
import Link from 'next/link';
import { getRewards } from '@/lib/cosmic';
import RewardCard from '@/components/RewardCard';
import StarCounter from '@/components/StarCounter';

export const metadata: Metadata = {
  title: "Rewards | Kate's Cleanup Routine",
  description: 'Earn stars by completing tasks and unlock awesome rewards!',
};

export default async function RewardsPage() {
  const rewards = await getRewards();

  // Calculate total possible stars from message
  const totalPossibleMessage = rewards.length > 0
    ? `${rewards.length} awesome rewards waiting to be unlocked!`
    : 'Check back soon for rewards!';

  return (
    <div>
      {/* Page Header */}
      <section className="gradient-bg-soft py-10 sm:py-14 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3">
            🏆 Rewards Store
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-6">
            {totalPossibleMessage} Complete cleaning tasks to earn stars and unlock them.
          </p>
          <StarCounter size="lg" />
        </div>
      </section>

      {/* Rewards Grid */}
      <section className="py-10 sm:py-14 px-4">
        <div className="max-w-6xl mx-auto">
          {rewards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {rewards.map((reward) => (
                <RewardCard key={reward.id} reward={reward} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No rewards yet!</h3>
              <p className="text-gray-500">Check back soon for awesome rewards to unlock.</p>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-12 bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              How to Earn Stars ⭐
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-green-50 rounded-xl">
                <div className="text-2xl mb-2">🟢</div>
                <p className="font-semibold text-gray-900">Easy Tasks</p>
                <p className="text-sm text-gray-500 mt-1">Earn 1–2 stars each</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-2">🟡</div>
                <p className="font-semibold text-gray-900">Medium Tasks</p>
                <p className="text-sm text-gray-500 mt-1">Earn 3–4 stars each</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-2">🟠</div>
                <p className="font-semibold text-gray-900">Challenge Tasks</p>
                <p className="text-sm text-gray-500 mt-1">Earn 5+ stars each</p>
              </div>
            </div>
            <div className="text-center mt-6">
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 gradient-bg text-white font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-fun"
              >
                🧹 Start Earning Stars!
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}