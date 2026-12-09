"use client";

import { useEffect } from "react";

/**
 * Locks page scrolling while an overlay (drawer, modal, lightbox) is open.
 * Restores the previous inline overflow value on close/unmount.
 */
export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const { body } = document;
    const previous = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previous;
    };
  }, [locked]);
}
