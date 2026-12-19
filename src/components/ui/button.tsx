import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const control =
  "border-0 font-normal cursor-pointer focus-visible:ring-0 active:not-aria-[haspopup]:translate-y-0";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate,opacity] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        solid: `${control} bg-control-ink text-primary-foreground hover:bg-control-ink-hover`,
        quiet: `${control} bg-control-quiet text-control-label hover:bg-control-quiet-hover`,
        chip: `${control} bg-control-chip text-control-label hover:bg-control-chip-hover hover:text-control-ink aria-pressed:bg-control-ink aria-pressed:text-primary-foreground`,
        switch: `${control} bg-transparent text-control-muted transition-none aria-pressed:bg-control-surface aria-pressed:text-control-ink`,
        page: `${control} bg-transparent text-control-ink transition-none aria-[current=page]:bg-control-surface enabled:hover:bg-control-surface disabled:cursor-default disabled:opacity-30`,
        key: `${control} bg-transparent text-control-soft`,
        menu: `${control} justify-start bg-transparent text-start text-muted-foreground transition-none hover:bg-control-menu-hover hover:text-control-ink`,
        inline: `${control} bg-transparent text-control-ink`,
        clear: `${control} bg-control-clear text-control-label`,
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        nav: "h-9 rounded-control px-3.75 text-control max-compact:hidden",
        search:
          "grid h-9 cursor-text grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.25 rounded-control-lg pe-2.5 ps-3 text-start text-control max-compact:w-9 max-compact:cursor-pointer max-compact:grid-cols-1 max-compact:place-items-center max-compact:gap-0 max-compact:p-0",
        "icon-control": "size-9 rounded-control hover:bg-control-quiet",
        chip: "h-8.5 rounded-full px-3.25 text-xs leading-normal",
        cta: "rounded-full px-4 py-2.5 text-base hover:bg-control-ink",
        page: "grid size-9 place-items-center rounded-full text-base",
        switch: "grid size-8 place-items-center rounded-full",
        key: "rounded-none ps-2 pt-1 pb-1 text-2xs",
        menu: "rounded-menu px-3 py-2.75 text-base",
        inline: "rounded-none ps-4 text-sm",
        clear: "grid size-6 place-items-center rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
