import type { Reward } from '@/types';

interface RewardCardProps {
  reward: Reward;
  currentStars?: number;
}

export default function RewardCard({ reward, currentStars = 0 }: RewardCardProps) {
  const { metadata } = reward;

  if (!metadata) {
    return null;
  }

  const pointsRequired = metadata.points_required;
  const isUnlocked = currentStars >= pointsRequired;
  const progressPercent = Math.min((currentStars / pointsRequired) * 100, 100);
  const imageUrl = metadata.reward_image?.imgix_url;

  return (
    <div
      className={`bg-white rounded-2xl border shadow-card overflow-hidden h-full transition-all duration-300 ${
        isUnlocked
          ? 'border-brand-green ring-2 ring-brand-green/20'
          : 'border-gray-100'
      }`}
    >
      {/* Image */}
      {imageUrl && (
        <div className="relative h-40 sm:h-48 overflow-hidden">
          <img
            src={`${imageUrl}?w=600&h=400&fit=crop&auto=format,compress`}
            alt={metadata.reward_name}
            width={300}
            height={200}
            className={`w-full h-full object-cover transition-all duration-300 ${
              isUnlocked ? '' : 'grayscale-[50%] opacity-80'
            }`}
          />
          {/* Status overlay */}
          {isUnlocked ? (
            <div className="absolute top-3 right-3 bg-brand-green text-white font-bold text-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              ✅ Unlocked!
            </div>
          ) : (
            <div className="absolute top-3 right-3 bg-gray-800/70 text-white font-bold text-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              🔒 {pointsRequired} ⭐
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Icon and title */}
        <div className="flex items-start gap-3 mb-3">
          {metadata.icon && (
            <span className={`text-2xl sm:text-3xl flex-shrink-0 ${isUnlocked ? 'animate-bounce-slow' : ''}`}>
              {metadata.icon}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate">
              {metadata.reward_name}
            </h3>
            <p className="text-sm text-brand-purple font-semibold">
              {pointsRequired} stars needed
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {metadata.description}
        </p>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-gray-500">
              {currentStars} / {pointsRequired} ⭐
            </span>
            <span className={isUnlocked ? 'text-brand-green' : 'text-brand-purple'}>
              {Math.round(progressPercent)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isUnlocked
                  ? 'bg-gradient-to-r from-brand-green to-emerald-400'
                  : 'bg-gradient-to-r from-brand-purple to-brand-pink'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}