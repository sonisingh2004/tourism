import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items = [], theme = "dark" }) {
  const isLightText = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide ${
          isLightText ? "text-background/75" : "text-ink-muted"
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 transition-colors ${
              isLightText ? "hover:text-brand-ochre" : "hover:text-brand-primary"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={`h-3.5 w-3.5 ${
                  isLightText ? "text-background/40" : "text-ink-subtle"
                }`}
                aria-hidden="true"
              />
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLightText ? "font-semibold text-background" : "font-semibold text-foreground"
                  }
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isLightText ? "hover:text-brand-ochre" : "hover:text-brand-primary"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
