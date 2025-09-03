import { cn } from '@/common/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

// -------------------------------------------------------------
// 1. Styles et variantes du Button
// -------------------------------------------------------------
const buttonVariants = cva(
  // classes de base pour tous les boutons
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      // types de bouton (style/couleur)
      variant: {
        default:
          'text-primary-foreground w-9 hover:bg-gray-100/90 dark:hover:bg-white/20',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      // tailles du bouton
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-8 w-8',
      },
    },
    // valeurs par défaut si rien n’est précisé
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

// -------------------------------------------------------------
// 2. Type des props du Button
// -------------------------------------------------------------
export interface ButtonProps
  // Hérite des props natives de <button> (onClick, disabled, type...)
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    // Ajoute props variant et size définies par cva
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

// -------------------------------------------------------------
// 3. Composant Button
// -------------------------------------------------------------
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  // destructuring props
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    // si asChild = true → rend un Slot (ex: <a>), sinon un <button>
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        // applique les variantes + éventuelles classes custom
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref} // passe la ref au DOM element
        {...props} // propage les autres props
      />
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
