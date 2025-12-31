import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to top on route changes and to hash anchors when present
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef<string | null>(null);
  const prevHashRef = useRef<string | null>(null);

  useEffect(() => {
    const isPathnameChange = prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    const isHashChange = hash !== prevHashRef.current;

    // If there's a hash (whether pathname changed or not), scroll to the hash element
    if (hash && isHashChange) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          // Use auto behavior for pathname changes, smooth for same-page hash changes
          const behavior = isPathnameChange ? "auto" : "smooth";
          el.scrollIntoView({ behavior: behavior as ScrollBehavior, block: "start" });
        }
      }, isPathnameChange ? 100 : 50);
      prevPathnameRef.current = pathname;
      prevHashRef.current = hash;
      return () => clearTimeout(timer);
    }

    // If navigating to a different page without a hash, scroll to top
    if (isPathnameChange && !hash) {
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }, 50);
      prevPathnameRef.current = pathname;
      prevHashRef.current = hash;
      return () => clearTimeout(timer);
    }

    prevPathnameRef.current = pathname;
    prevHashRef.current = hash;
  }, [pathname, hash]);

  return null;
};
