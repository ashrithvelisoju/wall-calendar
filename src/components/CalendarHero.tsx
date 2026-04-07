'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { MonthTheme } from '@/utils/themes';

interface CalendarHeroProps {
  imageUrl: string;
  month: string;
  year: number;
  theme: MonthTheme;
  flipDirection?: 'next' | 'prev' | null;
}

export default function CalendarHero({ imageUrl, month, year, theme, flipDirection }: CalendarHeroProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayImage, setDisplayImage] = useState(imageUrl);
  const [displayMonth, setDisplayMonth] = useState(month);
  const [displayYear, setDisplayYear] = useState(year);

  useEffect(() => {
    if (flipDirection && imageUrl !== displayImage) {
      setIsFlipping(true);
      
      // Halfway through animation, update content
      const halfwayTimeout = setTimeout(() => {
        setDisplayImage(imageUrl);
        setDisplayMonth(month);
        setDisplayYear(year);
      }, 300);

      // End animation
      const endTimeout = setTimeout(() => {
        setIsFlipping(false);
      }, 600);

      return () => {
        clearTimeout(halfwayTimeout);
        clearTimeout(endTimeout);
      };
    } else if (!flipDirection) {
      setDisplayImage(imageUrl);
      setDisplayMonth(month);
      setDisplayYear(year);
    }
  }, [imageUrl, month, year, flipDirection, displayImage]);

  const flipClass = isFlipping
    ? flipDirection === 'next'
      ? 'animate-flip-next'
      : 'animate-flip-prev'
    : '';

  return (
    <div className="relative w-full h-48 md:h-64 lg:h-72 overflow-hidden rounded-t-2xl" style={{ perspective: '1500px' }}>
      <div
        className={`relative w-full h-full transition-transform duration-600 transform-style-3d ${flipClass}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front face */}
        <div className="absolute inset-0 backface-hidden">
          <Image
            src={displayImage}
            alt={`${displayMonth} ${displayYear}`}
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          
          {/* Theme badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-black/30 backdrop-blur-sm`}>
              {theme.name}
            </span>
          </div>
          
          <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 text-right">
            <p className="text-white/90 text-lg md:text-xl font-medium">{displayYear}</p>
            <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide">
              {displayMonth}
            </h2>
          </div>
        </div>

        {/* Page fold effect during flip */}
        {isFlipping && (
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to ${flipDirection === 'next' ? 'left' : 'right'}, transparent 40%, rgba(0,0,0,0.1) 50%, transparent 60%)`,
              zIndex: 10,
            }}
          />
        )}
      </div>

      {/* Wave decoration with theme color */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-8 md:h-12">
          <path d="M0,10 Q25,0 50,5 T100,10 L100,10 L0,10 Z" fill={theme.waveColor} />
        </svg>
      </div>
    </div>
  );
}
