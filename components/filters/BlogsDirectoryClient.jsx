"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import BlogCard from "@/components/cards/BlogCard";

export default function BlogsDirectoryClient({ posts = [] }) {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = selectedCat === "All" || post.category === selectedCat;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [posts, search, selectedCat]);

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-sm border border-border-warm bg-surface-warm p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, destinations, or authors..."
              className="h-11 w-full rounded-sm border border-border-warm bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCat("All");
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground hover:border-brand-primary cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                selectedCat === cat
                  ? "bg-brand-primary text-white"
                  : "border border-border-warm bg-background text-foreground hover:border-brand-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-warm bg-surface-warm px-6 py-12 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No matching articles found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
