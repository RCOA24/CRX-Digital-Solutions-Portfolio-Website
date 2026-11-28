import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
const styles = cva(
  "inline-flex min-h-11 items-center justify-center px-5 font-semibold transition-colors cursor-pointer disabled:opacity-60",
  {
    variants: {
      tone: {
        primary: "bg-blue text-white hover:bg-ink",
        light: "bg-white text-ink hover:bg-mint",
        outline: "border border-current text-current hover:underline",
      },
    },
    defaultVariants: { tone: "primary" },
  },
);
export function Button({
  asChild,
  tone,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  asChild?: boolean;
  tone?: "primary" | "light" | "outline";
}) {
  const Root = asChild ? Slot : "button";
  return <Root className={styles({ tone, className })} {...props} />;
}
