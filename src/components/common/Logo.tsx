import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      <div
        className={`${iconSizes[size]} shrink-0 rounded-xl shadow-md shadow-indigo-500/25 group-hover:shadow-indigo-500/40 group-hover:scale-105 transition-all duration-200 overflow-hidden`}
      >
        <svg
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logo-bg" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3730a3" />
              <stop offset="48%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#9333ea" />
            </linearGradient>
            <linearGradient id="logo-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="logo-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0e7ff" />
            </linearGradient>
            <linearGradient id="logo-left" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c7d2fe" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
            <linearGradient id="logo-right" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.26" />
            </linearGradient>
            <linearGradient id="logo-bolt" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <rect width="512" height="512" rx="116" fill="url(#logo-bg)" />
          <path
            d="M0 116C0 51.935 51.935 0 116 0h280c64.065 0 116 51.935 116 116v128H0V116z"
            fill="url(#logo-sheen)"
          />
          <path
            d="M256 96L392 174L256 252L120 174Z"
            fill="url(#logo-top)"
            stroke="#ffffff"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <path
            d="M120 194L246 266V412L120 340Z"
            fill="url(#logo-left)"
            stroke="#e0e7ff"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M392 194L266 266V412L392 340Z"
            fill="url(#logo-right)"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M164 266L146 284L164 302M202 288L220 306L202 324"
            fill="none"
            stroke="#312e81"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M346 238L302 296H334L318 354L366 290H334Z"
            fill="url(#logo-bolt)"
            stroke="#fef08a"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {showText && (
        <span
          className={`font-black tracking-tight ${textSizes[size]} text-slate-900 dark:text-white flex items-center leading-none`}
        >
          <span>Web</span>
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 dark:from-indigo-400 dark:via-violet-400 dark:to-purple-400 bg-clip-text text-transparent">
            ToolBox
          </span>
        </span>
      )}
    </div>
  );
}
