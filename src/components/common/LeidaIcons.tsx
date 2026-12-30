import React from 'react';
import { AppId, IconShape } from '../../types/os';

export const LeidaMonogram: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M7 26V10H10.6V22.8H17.5V26H7Z"
      fill="currentColor"
    />
    <path
      d="M18.2 26L23.9 10H27.7L30.8 26H27.1L26.5 22.3H21.9L20.8 26H18.2ZM22.8 19.3H26L24.9 13.7L22.8 19.3Z"
      fill="currentColor"
    />
  </svg>
);

export const SunCloud3DIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <defs>
      <radialGradient id="sunGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFE17D" />
        <stop offset="60%" stopColor="#FFA94D" />
        <stop offset="100%" stopColor="#FF7A3D" />
      </radialGradient>
      <linearGradient id="cloudGrad" x1="12" y1="26" x2="48" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E2ECF8" />
      </linearGradient>
    </defs>
    {/* Sun Rays */}
    <g stroke="#FFB86C" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
      <line x1="39" y1="8" x2="39" y2="12" />
      <line x1="51" y1="13" x2="48" y2="16" />
      <line x1="56" y1="25" x2="52" y2="25" />
      <line x1="27" y1="13" x2="30" y2="16" />
    </g>
    <circle cx="39" cy="25" r="11" fill="url(#sunGrad)" />
    <path
      d="M21 50H44C49.5228 50 54 45.5228 54 40C54 34.8147 50.0537 30.5514 45 30.0494C43.2572 24.7916 38.3046 21 32.5 21C25.5964 21 20 26.5964 20 33.5C20 33.8981 20.0186 34.2918 20.0549 34.6805C15.5143 35.4212 12 39.3652 12 44.1C12 47.3585 14.6415 50 18 50H21Z"
      fill="url(#cloudGrad)"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth="1.2"
    />
  </svg>
);

interface AppIconProps {
  appId: AppId;
  shape?: IconShape;
  accent?: string;
  size?: number;
}

export const AppIconGlyph: React.FC<AppIconProps> = ({
  appId,
  shape = 'frameless',
  accent = '#0088FF',
  size = 46,
}) => {
  const renderArt = () => {
    switch (appId) {
      case 'leida-hub':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <defs>
              <linearGradient id="laHubG" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={accent} />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
            </defs>
            <path
              d="M11 33V15H15V29.2H23V33H11ZM24.2 33L30.5 15H34.7L38 33H33.9L33.2 28.8H28.1L27 33H24.2ZM29.1 25.3H32.6L31.4 19.2L29.1 25.3Z"
              fill="url(#laHubG)"
            />
          </svg>
        );
      case 'optic-cam':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <circle cx="24" cy="24" r="16" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="11.5" fill="#1E293B" />
            <circle cx="24" cy="24" r="7" fill={accent} opacity="0.85" />
            <circle cx="24" cy="24" r="3.5" fill="#0F172A" />
            <circle cx="21" cy="20.5" r="2" fill="#FFFFFF" opacity="0.85" />
            <circle cx="35.5" cy="12.5" r="2.2" fill="#FF5E3A" />
          </svg>
        );
      case 'arrow-browser':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <defs>
              <linearGradient id="arrowG" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor={accent} />
              </linearGradient>
            </defs>
            <path
              d="M9 22.5L39 10L29.5 39L23 26.5L9 22.5Z"
              fill="url(#arrowG)"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'workspace':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <rect x="8" y="13" width="32" height="23" rx="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
            <path d="M8 17C8 14.8 9.8 13 12 13H20L23 16.5H36C38.2 16.5 40 18.3 40 20.5V31C40 33.2 38.2 35 36 35H12C9.8 35 8 33.2 8 31V17Z" fill="#F8FAFC" stroke={accent} strokeWidth="1.5" />
            <path d="M18 24L15 26.5L18 29M30 24L33 26.5L30 29M25.5 23L22.5 30" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'design':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <path d="M24 10L34 26L24 38L14 26L24 10Z" fill="#FFF1F2" stroke="#FF5E3A" strokeWidth="1.6" />
            <circle cx="24" cy="10" r="2.8" fill={accent} />
            <circle cx="14" cy="26" r="2.5" fill="#38BDF8" />
            <circle cx="34" cy="26" r="2.5" fill="#FF5E3A" />
            <line x1="12" y1="15" x2="36" y2="15" stroke="#64748B" strokeWidth="1.3" strokeDasharray="2 2" />
          </svg>
        );
      case 'acoustics':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            {[11, 16, 21, 26, 31, 36].map((x, idx) => {
              const heights = [10, 18, 28, 22, 16, 9];
              const h = heights[idx];
              const y = 24 - h / 2;
              return (
                <rect
                  key={x}
                  x={x}
                  y={y}
                  width="2.6"
                  height={h}
                  rx="1.3"
                  fill={idx % 2 === 0 ? accent : '#64748B'}
                />
              );
            })}
          </svg>
        );
      case 'vault':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <path d="M9 15C9 12.8 10.8 11 13 11H21L24.5 15H35C37.2 15 39 16.8 39 19V33C39 35.2 37.2 37 35 37H13C10.8 37 9 35.2 9 33V15Z" fill="#BAE6FD" stroke={accent} strokeWidth="1.5" />
            <rect x="14" y="21" width="20" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9" />
          </svg>
        );
      case 'settings':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <circle cx="24" cy="24" r="13" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.2" strokeDasharray="4.5 3" />
            <circle cx="24" cy="24" r="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="3.5" fill={accent} />
          </svg>
        );
      case 'phone':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <path
              d="M15.5 11.5C16.8 10.8 18.4 11.2 19.3 12.3L22 15.6C22.7 16.5 22.6 17.8 21.8 18.6L19.8 20.6C21.4 23.6 24.4 26.6 27.4 28.2L29.4 26.2C30.2 25.4 31.5 25.3 32.4 26L35.7 28.7C36.8 29.6 37.2 31.2 36.5 32.5L35.2 34.8C34.2 36.5 32.1 37.3 30.2 36.8C21.6 34.5 13.5 26.4 11.2 17.8C10.7 15.9 11.5 13.8 13.2 12.8L15.5 11.5Z"
              fill={accent}
            />
          </svg>
        );
      case 'messages':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <path
              d="M24 11C15.7 11 9 16.4 9 23C9 26.5 10.8 29.7 13.8 31.8L12.5 37L18.4 34.2C20.2 34.7 22.1 35 24 35C32.3 35 39 29.6 39 23C39 16.4 32.3 11 24 11Z"
              fill={accent}
            />
            <circle cx="18.5" cy="23" r="2" fill="#FFFFFF" />
            <circle cx="24" cy="23" r="2" fill="#FFFFFF" />
            <circle cx="29.5" cy="23" r="2" fill="#FFFFFF" />
          </svg>
        );
      case 'calculator':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <rect x="12" y="9" width="24" height="30" rx="5" fill="#334155" />
            <rect x="15.5" y="12.5" width="17" height="6" rx="2" fill="#E2E8F0" />
            <circle cx="17.5" cy="23.5" r="1.8" fill="#FFFFFF" />
            <circle cx="24" cy="23.5" r="1.8" fill="#FFFFFF" />
            <circle cx="30.5" cy="23.5" r="1.8" fill={accent} />
            <circle cx="17.5" cy="29.5" r="1.8" fill="#FFFFFF" />
            <circle cx="24" cy="29.5" r="1.8" fill="#FFFFFF" />
            <circle cx="30.5" cy="29.5" r="1.8" fill="#FF5E3A" />
          </svg>
        );
      case 'notes':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <rect x="12" y="10" width="24" height="28" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="12" y="10" width="24" height="7" rx="3" fill="#FF9500" opacity="0.85" />
            <line x1="17" y1="22" x2="31" y2="22" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <line x1="17" y1="27.5" x2="28" y2="27.5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="17" y1="33" x2="25" y2="33" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'weather':
        return <SunCloud3DIcon size={size} />;
      case 'calendar':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <rect x="10" y="12" width="28" height="26" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <path d="M10 17C10 14.2 12.2 12 15 12H33C35.8 12 38 14.2 38 17V20H10V17Z" fill="#FF5E3A" />
            <text x="24" y="33" textAnchor="middle" fill="#121826" fontSize="13" fontWeight="700">30</text>
          </svg>
        );
      case 'music':
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <circle cx="17" cy="32" r="5" fill="#FF5E3A" />
            <circle cx="32" cy="29" r="5" fill={accent} />
            <path d="M21 32V14L36 11V29" stroke="#334155" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  if (shape === 'frameless') {
    return (
      <div
        className="flex items-center justify-center transition-all duration-300 leida-press"
        style={{ width: size, height: size }}
      >
        {renderArt()}
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center p-1.5 leida-glass transition-all duration-300 leida-press ${
        shape === 'circle' ? 'rounded-full' : 'rounded-[17px]'
      }`}
      style={{ width: size, height: size }}
    >
      {renderArt()}
    </div>
  );
};
