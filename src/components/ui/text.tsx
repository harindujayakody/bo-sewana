import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, useContext } from 'react';
import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva('font-sans text-foreground', {
  variants: {
    variant: {
      label: 'text-label',
      body: 'text-body',
      card: 'font-heading text-card',
      title: 'font-heading text-title',
      display: 'font-heading text-display',
    },
  },
  defaultVariants: { variant: 'body' },
});

/** Lets a container such as Button colour the text inside it. */
export const TextClassContext = createContext<string | undefined>(undefined);

/** Sets the heading font for the card, title and display text inside it. */
export const HeadingFontContext = createContext<string | undefined>(undefined);

export function Text({
  className,
  variant,
  ...props
}: TextProps & VariantProps<typeof textVariants>) {
  const inherited = useContext(TextClassContext);
  const headingFont = useContext(HeadingFontContext);
  const isHeading = variant === 'card' || variant === 'title' || variant === 'display';
  return (
    <RNText
      className={cn(textVariants({ variant }), isHeading && headingFont, inherited, className)}
      {...props}
    />
  );
}
