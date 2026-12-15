"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { DEFAULT_WEDDING_DETAILS, WeddingDetails } from "@/data/wedding";

interface WeddingContextValue {
  wedding: WeddingDetails;
  updateWedding: (next: WeddingDetails) => void;
  resetWedding: () => void;
  isCustomized: boolean;
}

const STORAGE_KEY = "nikah-wedding-details-bn-v7";
const CHANGE_EVENT = "nikah-wedding-storage-change-bn-v7";

const WeddingContext = createContext<WeddingContextValue | undefined>(undefined);

let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: { wedding: WeddingDetails; isCustomized: boolean } = {
  wedding: DEFAULT_WEDDING_DETAILS,
  isCustomized: false,
};

const SERVER_SNAPSHOT = cachedSnapshot;

function getClientSnapshot(): { wedding: WeddingDetails; isCustomized: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (raw) {
      const parsed = JSON.parse(raw) as WeddingDetails;
      if (parsed?.groom?.fullName && parsed?.bride?.fullName) {
        cachedSnapshot = { wedding: parsed, isCustomized: true };
        return cachedSnapshot;
      }
    }
  } catch {
    // Ignore invalid localStorage payloads and fall back to defaults.
  }
  cachedSnapshot = { wedding: DEFAULT_WEDDING_DETAILS, isCustomized: false };
  return cachedSnapshot;
}

function subscribe(callback: () => void) {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );

  const updateWedding = (next: WeddingDetails) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage quota issues.
    }
  };

  const resetWedding = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <WeddingContext.Provider
      value={{
        wedding: state.wedding,
        isCustomized: state.isCustomized,
        updateWedding,
        resetWedding,
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
}

export function useWeddingDetails() {
  const context = useContext(WeddingContext);
  if (!context) {
    throw new Error("useWeddingDetails must be used within a WeddingProvider");
  }
  return context;
}
