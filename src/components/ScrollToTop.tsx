import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to top on route changes and to hash anchors when present
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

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

    // Default: reset to top on route change
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};
