import { cva, type VariantProps } from 'class-variance-authority';
import { Pressable, type PressableProps } from 'react-native';

import { cn } from '@/lib/utils';

import { TextClassContext } from './text';

const buttonVariants = cva(
  'min-h-14 flex-row items-center justify-center gap-3 rounded-xl px-6 py-2 active:opacity-80 disabled:opacity-50',
  {
    variants: {
      variant: { default: 'bg-primary', outline: 'border border-border bg-card' },
    },
    defaultVariants: { variant: 'default' },
  }
);

export function Button({
  className,
  variant,
  ...props
}: PressableProps & VariantProps<typeof buttonVariants>) {
  return (
    <TextClassContext.Provider
      value={cn('font-sans-semibold', variant !== 'outline' && 'text-primary-foreground')}>
      <Pressable
        accessibilityRole="button"
        className={cn(buttonVariants({ variant }), className)}
        {...props}
      />
    </TextClassContext.Provider>
  );
}
