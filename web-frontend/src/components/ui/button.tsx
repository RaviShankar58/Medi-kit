import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/**
 * shadcn/ui button, customised for the BasicKit design system: pill shape, larger marketing
 * sizes (lg / xl) and a `glass` variant. Use `buttonVariants()` to style an <a> as a button.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[background-color,box-shadow,transform,color] duration-200 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-[inset_0_1px_0_0_oklch(1_0_0/0.25),0_8px_20px_-8px_var(--color-brand-700)] hover:bg-brand-700',
        outline:
          'border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-brand-100',
        glass: 'glass-subtle text-foreground hover:bg-white/75',
        inverted: 'bg-white text-brand-900 hover:bg-brand-50',
        ghost: 'hover:bg-muted hover:text-foreground aria-expanded:bg-muted',
        destructive: 'bg-destructive/10 text-destructive hover:bg-destructive/20',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 gap-1.5 px-4',
        xs: 'h-6 gap-1 px-2 text-xs [&_svg:not([class*=size-])]:size-3',
        sm: 'h-8 gap-1.5 px-3 text-[0.8125rem] [&_svg:not([class*=size-])]:size-3.5',
        lg: 'h-11 gap-2 px-5 text-[0.9375rem]',
        xl: 'h-12 gap-2 px-6 text-base',
        icon: 'size-9',
        'icon-xs': 'size-6 [&_svg:not([class*=size-])]:size-3',
        'icon-sm': 'size-8',
        'icon-lg': 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
