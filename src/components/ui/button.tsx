import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:brightness-110 glow-primary",
        cta:
          "bg-gradient-to-r from-primary via-[#ff3b1f] to-accent font-bold text-white shadow-xl shadow-primary/35 ring-2 ring-white/10 hover:scale-[1.02] hover:shadow-primary/50 hover:brightness-110 active:scale-[0.98]",
        secondary:
          "border border-border bg-secondary/80 text-secondary-foreground hover:border-accent/50 hover:bg-secondary",
        ghost: "text-foreground hover:bg-white/5",
        accent:
          "bg-accent text-accent-foreground hover:brightness-110",
      },
        size: {
          default: "h-11 px-6",
          lg: "h-12 px-8 text-base",
          xl: "h-14 px-10 text-base font-bold sm:text-lg",
          "2xl": "h-16 px-12 text-lg font-bold sm:px-14 sm:text-xl",
          sm: "h-9 px-4 text-xs",
        },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
