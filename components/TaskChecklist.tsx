'use client';

import { useState, useEffect, useCallback } from 'react';
import type { CleaningTask } from '@/types';

interface TaskChecklistProps {
  task: CleaningTask;
}

export default function TaskChecklist({ task }: TaskChecklistProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [mounted, setMounted] = useState(false);

  const storageKey = `task-completed-${task.slug}`;

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(storageKey);
    if (saved === 'true') {
      setIsCompleted(true);
    }
  }, [storageKey]);

  const handleToggle = useCallback(() => {
    const newValue = !isCompleted;
    setIsCompleted(newValue);
    localStorage.setItem(storageKey, String(newValue));

    // Update star count
    const currentStars = parseInt(localStorage.getItem('cleanup-stars') || '0', 10);
    const points = task.metadata?.points ?? 0;

    if (newValue) {
      // Completing task — add points
      const newStars = currentStars + points;
      localStorage.setItem('cleanup-stars', String(newStars));

      // Show celebration
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    } else {
      // Un-completing task — remove points
      const newStars = Math.max(0, currentStars - points);
      localStorage.setItem('cleanup-stars', String(newStars));
    }

    // Dispatch event for StarCounter to pick up
    window.dispatchEvent(new Event('stars-updated'));
  }, [isCompleted, storageKey, task.metadata?.points]);

  if (!mounted) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 animate-pulse">
        <div className="h-14 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Celebration overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className="text-center animate-bounce">
            <div className="text-6xl sm:text-8xl mb-4">🎉</div>
            <div className="text-2xl sm:text-4xl font-bold text-brand-purple bg-white/90 rounded-2xl px-6 py-4 shadow-fun-lg">
              +{task.metadata?.points ?? 0} Stars! ⭐
            </div>
          </div>
          {/* Confetti-like emojis */}
          <div className="absolute inset-0 overflow-hidden">
            {['🌟', '✨', '💫', '⭐', '🎊', '🎉', '🏆', '💪'].map((emoji, i) => (
              <span
                key={i}
                className="absolute text-3xl animate-float"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + (i % 3) * 20}%`,
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: `${2 + (i % 2)}s`,
                }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`w-full flex items-center gap-4 p-4 sm:p-6 rounded-2xl border-2 transition-all duration-300 ${
          isCompleted
            ? 'bg-green-50 border-brand-green text-green-800'
            : 'bg-purple-50 border-brand-purple-light hover:border-brand-purple text-gray-800'
        }`}
      >
        {/* Custom checkbox */}
        <div
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isCompleted
              ? 'bg-brand-green border-brand-green text-white'
              : 'border-gray-300 bg-white'
          }`}
        >
          {isCompleted && (
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        <div className="flex-1 text-left">
          <p className={`text-lg sm:text-xl font-bold ${isCompleted ? 'line-through opacity-70' : ''}`}>
            {isCompleted ? "Done! Great job! 🎉" : "Mark as Done!"}
          </p>
          <p className="text-sm mt-0.5 opacity-70">
            {isCompleted
              ? `You earned ${task.metadata?.points ?? 0} stars ⭐`
              : `Complete this task to earn ${task.metadata?.points ?? 0} stars ⭐`}
          </p>
        </div>

        {/* Star icon */}
        <span className={`text-2xl sm:text-3xl ${isCompleted ? 'animate-bounce-slow' : ''}`}>
          {isCompleted ? '⭐' : '☆'}
        </span>
      </button>
    </div>
  );
}