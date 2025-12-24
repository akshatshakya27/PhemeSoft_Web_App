import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to top on route changes and to hash anchors when present
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (hash) {
      // Defer to ensure DOM for target exists
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      // If not found immediately, try shortly after mount
      const t = setTimeout(() => {
        const elLater = document.getElementById(id);
        elLater?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
      return () => clearTimeout(t);
    }

    // Only scroll to top if this is a navigation (not initial load/refresh)
    if (prevPathnameRef.current !== null && prevPathnameRef.current !== pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
    
    prevPathnameRef.current = pathname;
  }, [pathname, hash]);

  return null;
};
