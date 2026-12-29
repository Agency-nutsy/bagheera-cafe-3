"use client";

import { useState, useCallback, createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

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
          <motion.div
            key="ssr-curtain"
            className="fixed inset-0 z-[99998] bg-parchment pointer-events-none"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
        )}
        {loading && isHome && (
          <LoadingScreen
            key="lottie-loader"
            onComplete={handleLoadingComplete}
            preloadHero
          />
        )}
      </AnimatePresence>
      <div>{children}</div>
    </LoadingContext.Provider>
  );
};

export default AppShell;
