import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, useContext } from 'react';
import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva('font-sans text-foreground', {
  variants: {
    variant: {
      label: 'text-label',
      body: 'text-body',
      title: 'font-sans-semibold text-title',
      verse: 'font-verse text-verse',
      display: 'font-verse text-display',
    },
  },
  defaultVariants: { variant: 'body' },
});

/** Lets a container such as Button colour the text inside it. */
export const TextClassContext = createContext<string | undefined>(undefined);

export function Text({
  className,
  variant,
  ...props
}: TextProps & VariantProps<typeof textVariants>) {
  const inherited = useContext(TextClassContext);
  return <RNText className={cn(textVariants({ variant }), inherited, className)} {...props} />;
}
