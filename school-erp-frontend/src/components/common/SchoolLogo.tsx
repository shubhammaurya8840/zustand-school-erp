'use client';

import React from 'react';
import Link from 'next/link';

interface SchoolLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showText?: boolean;
  compactMobile?: boolean;
  href?: string;
  className?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  size = 'md',
  showTagline = true,
  showText = true,
  compactMobile = false,
  href = '/',
  className = '',
}) => {
  const sizeMap = {
    sm: { imgClass: 'w-8 h-8 sm:w-9 sm:h-9', title: 'text-xs sm:text-sm', tag: 'text-[9px]' },
    md: { imgClass: 'w-8 h-8 sm:w-11 sm:h-11', title: 'text-xs sm:text-base font-bold', tag: 'text-[9px] sm:text-[10px]' },
    lg: { imgClass: 'w-11 h-11 sm:w-14 sm:h-14', title: 'text-base sm:text-xl font-extrabold', tag: 'text-[10px] sm:text-xs' },
    xl: { imgClass: 'w-14 h-14 sm:w-18 sm:h-18', title: 'text-xl sm:text-2xl font-black', tag: 'text-xs tracking-wider' },
  };

  const currentSize = sizeMap[size];

  const content = (
    <div className={`flex items-center gap-2 sm:gap-3 select-none group min-w-0 ${className}`}>
      <div className="relative flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
        {/* Soft Golden Ambient Glow */}
        <div className="absolute inset-0 bg-amber-400/20 blur-md rounded-full -z-10" />
        <img
          src="/school-logo.svg"
          alt="Zustand Public School Crest"
          className={`${currentSize.imgClass} drop-shadow-sm object-contain`}
        />
      </div>

      {showText && (
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`${currentSize.title} tracking-tight text-slate-800 leading-tight group-hover:text-slate-900 transition-colors truncate`}
            >
              Zustand Public School
            </span>
          </div>
          {showTagline && (
            <span
              className={`${compactMobile ? 'hidden sm:block' : ''} ${currentSize.tag} uppercase font-semibold text-amber-700/80 tracking-wider sm:tracking-widest mt-0.5 leading-none truncate`}
            >
              Knowledge • Character • Bright Future
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
};

