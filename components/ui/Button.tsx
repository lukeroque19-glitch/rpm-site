import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };
  const variants = {
    primary:
      "bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:bg-accent-dark hover:shadow-[0_6px_20px_rgba(37,99,235,0.45)] hover:-translate-y-0.5",
    secondary:
      "bg-white text-ink border border-surface-border shadow-soft hover:border-ink/20 hover:-translate-y-0.5",
    ghost: "text-ink-soft hover:text-ink",
    inverse:
      "bg-white text-ink shadow-lift hover:bg-white/90 hover:-translate-y-0.5",
  };

  const cls = cn(base, sizes[size], variants[variant], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
