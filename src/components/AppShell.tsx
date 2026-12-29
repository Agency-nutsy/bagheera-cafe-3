"use client";

import { useState, useCallback, createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";

const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), {
  ssr: false,
});

const LoadingContext = createContext({ isLoaded: false });

export const useAppLoaded = () => useContext(LoadingContext);

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Loading screen ONLY ever runs on the homepage ("/")
  const [loading, setLoading] = useState<boolean>(isHome);
  const prevPathRef = useRef<string>(pathname);

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    if (pathname === "/") {
      // Trigger loading screen when navigating back to "/" from another page
      if (prev !== "/") {
        setLoading(true);
      }
    } else {
      setLoading(false);
    }
  }, [pathname]);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoaded: !loading }}>
      <AnimatePresence>
        {loading && isHome && (
          <LoadingScreen onComplete={handleLoadingComplete} preloadHero />
        )}
      </AnimatePresence>
      <div>{children}</div>
    </LoadingContext.Provider>
  );
};

export default AppShell;
