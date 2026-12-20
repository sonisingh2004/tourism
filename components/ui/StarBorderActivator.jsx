"use client";

import { useEffect } from "react";

/**
 * Runs the StarBorder animation only while a button is near the viewport.
 * Keeps dozens of off-screen CTA rims from animating needlessly.
 */
export default function StarBorderActivator() {
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observed = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("rb-star-visible", entry.isIntersecting);
        });
      },
      { rootMargin: "80px 0px" }
    );

    const observeTree = (root) => {
      if (!root) return;
      if (root.nodeType === 1 && root.matches?.(".rb-star-border") && !observed.has(root)) {
        observed.add(root);
        observer.observe(root);
      }
      root.querySelectorAll?.(".rb-star-border").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    observeTree(document.body);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => observeTree(node));
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
