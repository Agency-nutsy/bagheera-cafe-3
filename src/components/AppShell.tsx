"use client";

import { useState, useCallback, createContext, useContext, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";

const DIRECT_SEEN_KEY = "bagheera_loader_seen_once";

const LoadingContext = createContext({ isLoaded: false });

export const useAppLoaded = () => useContext(LoadingContext);

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  // Always start true so SSR HTML matches initial client hydration (zero mismatch)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (pathname === "/") {
      try {
        sessionStorage.setItem(DIRECT_SEEN_KEY, "1");
      } catch {
        // ignore storage restrictions
      }
      return;
    }

    try {
      if (sessionStorage.getItem(DIRECT_SEEN_KEY) === "1") {
        setLoading(false);
      } else {
        sessionStorage.setItem(DIRECT_SEEN_KEY, "1");
      }
    } catch {
      setLoading(false);
    }
  }, [pathname]);

  const handleLoadingComplete = useCallback(() => {
    try {
      sessionStorage.setItem(DIRECT_SEEN_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
    setLoading(false);
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoaded: !loading }}>
      <AnimatePresence>
        {loading && (
          <LoadingScreen
            onComplete={handleLoadingComplete}
            preloadHero={pathname === "/"}
          />
        )}
      </AnimatePresence>
      <div>{children}</div>
    </LoadingContext.Provider>
  );
};

export default AppShell;
