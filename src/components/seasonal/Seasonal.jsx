"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { englishPath } from "@/i18n/routes";
import useLoaderDone from "@/hooks/use-loader-done";
import { asset, seasonAt, selectSeason, settings } from "./calendar.mjs";
import { positions } from "./themes.mjs";
import controls from "./controls.module.css";

const Layer = dynamic(() => import("./Layer"));
const development = process.env.NODE_ENV === "development";
const Preview = process.env.NODE_ENV === "development" ? dynamic(() => import("./Preview")) : null;
const Context = createContext(null);
const preference = "wadotax:hide-decorations";
const legal = ["/terms-of-service", "/privacy-policy"];
const initial = { ...settings, replay: 0 };

export function SeasonalProvider({ children, enabled = settings.enabled, paused = false }) {
  const path = usePathname();
  const allowed = enabled && !legal.includes(englishPath(path));
  const [season, setSeason] = useState("none");
  const [hidden, setHidden] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [tools, setTools] = useState(false);
  const [options, setOptions] = useState(initial);
  const ready = useLoaderDone();

  useEffect(() => {
    if (!allowed) return;
    function syncPreference() {
      try {
        setHidden(localStorage.getItem(preference) === "1");
      } catch {
        /* Private browsing can disable storage. */
      }
    }
    function refresh() {
      const preview = development ? new URLSearchParams(location.search).get("season") : null;
      setSeason(selectSeason(seasonAt(), preview, development));
    }
    function openPreview() {
      refresh();
      if (development) {
        const search = new URLSearchParams(location.search);
        setTools(
          search.has("season") && search.get("season") !== "none" && search.get("tools") !== "0",
        );
      }
    }
    function shortcut(e) {
      if (e.altKey && e.shiftKey && e.code === "KeyS") setTools((value) => !value);
    }
    syncPreference();
    openPreview();
    const timer = setInterval(refresh, 60000);
    window.addEventListener("storage", syncPreference);
    window.addEventListener("popstate", openPreview);
    window.addEventListener("pageshow", syncPreference);
    document.addEventListener("visibilitychange", refresh);
    if (development) window.addEventListener("keydown", shortcut);
    return () => {
      clearInterval(timer);
      window.removeEventListener("storage", syncPreference);
      window.removeEventListener("pageshow", syncPreference);
      window.removeEventListener("popstate", openPreview);
      document.removeEventListener("visibilitychange", refresh);
      if (development) window.removeEventListener("keydown", shortcut);
    };
  }, [allowed, path]);

  const available = allowed && season !== "none";
  const active = available && !hidden;
  // The existing GSAP controls own their own playback state. Listen without
  // replacing their handlers or altering any host animation timeline.
  useEffect(() => {
    if (!active) return;
    const buttons = [...document.querySelectorAll("[data-people-pause], [data-footer-pause]")];
    function sync() {
      setStopped(
        document.hidden || buttons.some((button) => button.getAttribute("aria-pressed") === "true"),
      );
    }
    sync();
    const observer = new MutationObserver(sync);
    for (const button of buttons)
      observer.observe(button, { attributes: true, attributeFilter: ["aria-pressed"] });
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, path]);

  function hide(value) {
    setHidden(value);
    try {
      if (value) localStorage.setItem(preference, "1");
      else localStorage.removeItem(preference);
    } catch {
      /* Keep the in-memory preference. */
    }
  }

  function choose(value) {
    const url = new URL(location.href);
    if (value === "auto") url.searchParams.delete("season");
    else url.searchParams.set("season", value);
    window.history.replaceState(null, "", url);
    setSeason(selectSeason(seasonAt(), value, development));
    setOptions(initial);
  }

  return (
    <Context.Provider
      value={{
        available,
        hidden,
        hide,
        season: active ? season : "none",
        paused: paused || stopped,
        ready,
        options,
      }}
    >
      {children}
      {Preview && allowed && tools && (
        <Preview
          season={season}
          choose={choose}
          options={options}
          change={setOptions}
          hidden={hidden}
          hide={hide}
        />
      )}
    </Context.Provider>
  );
}

export function Decor({ slot, paused = false }) {
  const context = useContext(Context);
  if (!context) return null;
  const { options, season } = context;
  const name = asset(season, slot, options.disabledSlots);
  if (!name || (name === "snow" && (!options.effects.drift || !options.snow))) return null;
  return (
    <Layer
      key={name + ":" + options.replay}
      name={name}
      slot={slot}
      options={options}
      paused={paused || context.paused || (!context.ready && !positions[slot].duringIntro)}
    />
  );
}

export function DecorationPreference() {
  const context = useContext(Context);
  const fr = useLocale() === "fr";
  if (!context?.available) return null;
  const { hidden, hide } = context;
  return (
    <button
      type="button"
      className={controls.preference}
      role="switch"
      aria-checked={!hidden}
      aria-label={fr ? "Décorations saisonnières" : "Seasonal decorations"}
      onClick={() => hide(!hidden)}
    >
      {fr ? "Décor" : "Decor"}
      <span aria-hidden="true" />
    </button>
  );
}
