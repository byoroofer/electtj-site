import Link from "next/link";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  children: ReactNode;
  className?: string;
  external?: boolean;
  href: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "ghost" | "light";
};

export function ButtonLink({
  children,
  className,
  external,
  href,
  size = "md",
  variant = "primary",
}: ButtonLinkProps) {
  const classes = cn(
    buttonVariants({
      size,
      variant:
        variant === "primary"
          ? "default"
          : variant === "secondary"
            ? "secondary"
            : variant === "light"
              ? "light"
              : "ghost",
    }),
    className,
  );
  const isProtocolLink =
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const shouldOpenExternally = external ?? isProtocolLink;

  if (shouldOpenExternally) {
    return (
      <a
        className={classes}
        href={href}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        target={href.startsWith("http") ? "_blank" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
