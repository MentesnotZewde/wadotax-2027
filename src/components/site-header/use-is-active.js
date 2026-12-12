"use client";

import { useCallback, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const subscribe = (onChange) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/**
 * Returns a matcher for aria-current. A link is active when its path matches
 * usePathname() and, for hash links, the current location hash matches too.
 * External links are never active.
 */
export default function useIsActive() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  return useCallback(
    (href) => {
      if (/^https?:/.test(href)) return false;
      const [path, fragment] = href.split("#");
      if ((path || "/") !== pathname) return false;
      // Home ("#top") is active while no other section hash is set.
      if (!fragment || fragment === "top") return !hash || hash === "#top";
      return `#${fragment}` === hash;
    },
    [pathname, hash],
  );
}
