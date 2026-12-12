"use client";

import { useEffect, useState } from "react";
import { LOADER_DONE_EVENT } from "@/components/site-loader/constants";

/**
 * Returns true once the site loader has finished (or was skipped).
 * Use it to start hero entrance animations after the intro.
 */
export default function useLoaderDone() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.__wadotaxLoaded) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with an external event source
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(LOADER_DONE_EVENT, onDone);
    return () => window.removeEventListener(LOADER_DONE_EVENT, onDone);
  }, []);

  return done;
}
