"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

const tabs = [
  ["mission", "Our Mission"],
  ["journey", "Our Story"],
  ["approach", "Our Approach"],
];

export default function AboutTabs({ mission, journey, approach }) {
  const copy = useCopy();

  const panels = { mission, journey, approach };
  const [active, setActive] = useState("mission");
  const root = useRef(null);

  useEffect(() => {
    function syncHash() {
      const id = window.location.hash.slice(1);
      if (tabs.some(([key]) => key === id)) setActive(id);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (active !== "journey") root.current.querySelector("video")?.pause();
  }, [active]);

  function select(id) {
    setActive(id);
    window.history.replaceState(null, "", "#" + id);
  }
  function onKey(event, index) {
    const positions = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const id = tabs[positions[event.key]][0];
    document.getElementById(id).focus({ preventScroll: true });
    select(id);
  }
  return (
    <div ref={root} className={styles.about}>
      <div role="tablist" aria-label={copy("About WadoTax")} className={styles.tabs}>
        {tabs.map(([id, label], i) => (
          <button
            type="button"
            key={id}
            id={id}
            role="tab"
            aria-selected={active === id}
            tabIndex={active === id ? 0 : -1}
            aria-controls={id + "-panel"}
            onClick={() => select(id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {copy(label)}
          </button>
        ))}
      </div>
      {tabs.map(([id]) => (
        <section
          key={id}
          role="tabpanel"
          aria-labelledby={id}
          id={id + "-panel"}
          tabIndex={0}
          hidden={active !== id}
          className={styles[id]}
        >
          {panels[id]}
        </section>
      ))}
    </div>
  );
}
