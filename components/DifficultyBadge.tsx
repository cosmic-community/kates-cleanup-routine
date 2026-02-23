import type { TaskDifficulty } from '@/types';

interface DifficultyBadgeProps {
  difficulty: TaskDifficulty;
  size?: 'sm' | 'md' | 'lg';
}

export default function DifficultyBadge({ difficulty, size = 'md' }: DifficultyBadgeProps) {
  const getStyles = (): string => {
    switch (difficulty) {
      case 'Easy Peasy 🟢':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium 🟡':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Challenge 🟠':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSizeClasses = (): string => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5';
      case 'lg':
        return 'text-base px-4 py-1.5';
      default:
        return 'text-sm px-3 py-1';
    }
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${getStyles()} ${getSizeClasses()}`}
    >
      {difficulty}
    </span>
  );
}