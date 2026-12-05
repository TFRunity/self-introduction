import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
};

export function ActionLink({ href, children, variant = "primary" }: ActionLinkProps) {
  return (
    <a className="action-link" data-variant={variant} href={href}>
      <span className="action-link-content">
        {children}
        {variant === "primary" && <ArrowUpRight aria-hidden="true" size={18} />}
      </span>
    </a>
  );
}
