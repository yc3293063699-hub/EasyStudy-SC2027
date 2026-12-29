import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'surface' | 'elevated' | 'subtle' | 'fast';
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const VARIANT_CLASS = {
  surface: 'glass-surface',
  elevated: 'glass-elevated',
  subtle: 'glass-subtle',
  fast: 'fast-method-card',
};

const PAD_CLASS = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5',
};

/** 液态玻璃基础卡片容器 */
export const GlassCard: React.FC<GlassCardProps> = ({
  variant = 'surface',
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...rest
}) => {
  return (
    <div
      className={`rounded-2xl ${VARIANT_CLASS[variant]} ${PAD_CLASS[padding]} ${
        interactive ? 'glass-press cursor-pointer' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
