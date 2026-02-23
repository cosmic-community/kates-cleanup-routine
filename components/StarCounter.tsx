'use client';

import { useState, useEffect } from 'react';

interface StarCounterProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function StarCounter({ size = 'md' }: StarCounterProps) {
  const [stars, setStars] = useState<number>(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedStars = localStorage.getItem('cleanup-stars');
    if (savedStars) {
      setStars(parseInt(savedStars, 10));
    }

    // Listen for custom star update events
    const handleStarUpdate = () => {
      const updatedStars = localStorage.getItem('cleanup-stars');
      if (updatedStars) {
        setStars(parseInt(updatedStars, 10));
      }
    };

    window.addEventListener('stars-updated', handleStarUpdate);
    return () => window.removeEventListener('stars-updated', handleStarUpdate);
  }, []);

  if (!mounted) {
    return null;
  }

  const sizeClasses = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-xl px-6 py-3',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-full font-bold text-yellow-700 ${sizeClasses[size]}`}
    >
      <span className="animate-bounce-slow">⭐</span>
      <span>{stars} Stars</span>
    </div>
  );
}