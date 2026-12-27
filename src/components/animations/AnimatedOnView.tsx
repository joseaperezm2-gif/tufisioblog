import type { ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { cn } from '@/utils/classNames';

type AnimationType = 'fade-up' | 'fade-left' | 'fade-right' | 'fade-in';
type AnimationDelay = 0 | 100 | 200 | 300 | 400 | 500 | 600;

interface AnimatedOnViewProps {
  children: ReactNode;
  type?: AnimationType;
  delay?: AnimationDelay;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
  as?: 'div' | 'section' | 'article' | 'li';
}

const variantsByType: Record<AnimationType, Variants> = {
  'fade-up': { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } },
  'fade-left': { hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } },
  'fade-right': { hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } },
  'fade-in': { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

export function AnimatedOnView({
  children,
  type = 'fade-up',
  delay = 0,
  duration = 0.7,
  className,
  once = true,
  amount = 0.2,
  as = 'div',
}: AnimatedOnViewProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variantsByType[type]}
      transition={{ duration, delay: delay / 1000, ease: 'easeOut' }}
    >
      {children}
    </Tag>
  );
}

export default AnimatedOnView;
