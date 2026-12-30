"use client";

import { useEffect } from "react";

import { readUtm, UTM_STORAGE_KEY } from "@/lib/utm";

/** Remembers the utm_ tags a visitor arrived with, so the contact form can say where the lead came from. */
export function UtmCapture() {
  useEffect(() => {
    const utm = readUtm(window.location.search);
    if (!utm) return;
    try {
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    } catch {
      // Storage blocked (private mode): the lead just won't show a source.
    }
  }, []);
  return null;
}
