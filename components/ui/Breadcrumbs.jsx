import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items = [], theme = "dark" }) {
  const isLightText = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${
          isLightText ? "text-white/80" : "text-ink-muted"
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              isLightText ? "hover:text-white" : "hover:text-brand-primary"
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
                  isLightText ? "text-white/45" : "text-ink-muted/55"
                }`}
                aria-hidden="true"
              />
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLightText ? "font-semibold text-white" : "font-semibold text-foreground"
                  }
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isLightText ? "hover:text-white" : "hover:text-brand-primary"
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
