"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface MusicContextValue {
  isPlaying: boolean;
  waitingForGesture: boolean;
  toggleMusic: () => void;
  startMusic: () => void;
  stopMusic: () => void;
  startIfAllowed: () => void;
}

const MUSIC_URL = "/hitslab-arabic-islamic-muslim-music-489034.mp3";
const TARGET_VOLUME = 0.72;

const MusicContext = createContext<MusicContextValue | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [waitingForGesture, setWaitingForGesture] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const isStartingRef = useRef(false);
  const userMutedRef = useRef(false);

  const fadeAudioElement = useCallback(
    (audio: HTMLAudioElement, targetVol: number, onDone?: () => void) => {
      if (fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      const startVol = audio.volume;
      const steps = 14;
      let current = 0;
      fadeTimerRef.current = window.setInterval(() => {
        if (audioElRef.current !== audio) {
          if (fadeTimerRef.current) {
            window.clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
          return;
        }
        current += 1;
        const ratio = current / steps;
        audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
        if (current >= steps) {
          if (fadeTimerRef.current) {
            window.clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
          onDone?.();
        }
      }, 45);
    },
    []
  );

  const ensureAudioElement = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioElRef.current) {
      const audio = new Audio(MUSIC_URL);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audioElRef.current = audio;
    }
    return audioElRef.current;
  }, []);

  const startMusic = useCallback(() => {
    userMutedRef.current = false;
    if (isPlayingRef.current || isStartingRef.current) return;

    const audio = ensureAudioElement();
    if (!audio) return;

    isStartingRef.current = true;
    audio.muted = false;
    audio
      .play()
      .then(() => {
        if (audioElRef.current !== audio) return;
        isStartingRef.current = false;
        if (userMutedRef.current || audio.paused) {
          audio.pause();
          return;
        }
        isPlayingRef.current = true;
        setIsPlaying(true);
        setWaitingForGesture(false);
        fadeAudioElement(audio, TARGET_VOLUME);
      })
      .catch((err) => {
        if (audioElRef.current !== audio) return;
        isStartingRef.current = false;

        // Browser blocked unmuted autoplay before first interaction:
        // silently pre-buffer muted so the very first tap unmutes instantaneously.
        if (err instanceof DOMException && err.name === "NotAllowedError") {
          setWaitingForGesture(true);
          audio.muted = true;
          audio.play().catch(() => {});
        }
      });
  }, [ensureAudioElement, fadeAudioElement]);

  const stopMusic = useCallback(() => {
    userMutedRef.current = true;
    isStartingRef.current = false;
    isPlayingRef.current = false;
    setIsPlaying(false);
    setWaitingForGesture(false);

    const audio = audioElRef.current;
    if (audio && !audio.paused) {
      fadeAudioElement(audio, 0, () => {
        if (!isPlayingRef.current && audioElRef.current === audio) {
          audio.pause();
        }
      });
    }
  }, [fadeAudioElement]);

  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [startMusic, stopMusic]);

  const startIfAllowed = useCallback(() => {
    if (!userMutedRef.current && !isPlayingRef.current) {
      startMusic();
    }
  }, [startMusic]);

  // Attempt default playback right after loading and on first user interaction if browser blocks autoplay
  useEffect(() => {
    const audio = ensureAudioElement();
    startIfAllowed();

    const handleLoaded = () => {
      if (!userMutedRef.current && !isPlayingRef.current && audio?.paused) {
        startIfAllowed();
      }
    };

    const handleFirstGesture = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-music-toggle="true"]')) {
        return;
      }
      if (!userMutedRef.current && !isPlayingRef.current) {
        startMusic();
      }
      if (isPlayingRef.current || userMutedRef.current) {
        cleanupUnlock();
      }
    };

    const cleanupUnlock = () => {
      audio?.removeEventListener("canplaythrough", handleLoaded);
      window.removeEventListener("load", handleLoaded);
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("mousedown", handleFirstGesture, true);
      window.removeEventListener("touchstart", handleFirstGesture, true);
      window.removeEventListener("touchend", handleFirstGesture, true);
      window.removeEventListener("click", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
    };

    audio?.addEventListener("canplaythrough", handleLoaded, { once: true });
    if (document.readyState !== "complete") {
      window.addEventListener("load", handleLoaded, { once: true });
    }
    window.addEventListener("pointerdown", handleFirstGesture, true);
    window.addEventListener("mousedown", handleFirstGesture, true);
    window.addEventListener("touchstart", handleFirstGesture, true);
    window.addEventListener("touchend", handleFirstGesture, true);
    window.addEventListener("click", handleFirstGesture, true);
    window.addEventListener("keydown", handleFirstGesture, true);

    return cleanupUnlock;
  }, [ensureAudioElement, startIfAllowed, startMusic]);

  // Pause smoothly when tab is hidden, resume on return if active
  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioElRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (isPlayingRef.current && !audio.paused) {
          audio.pause();
        }
      } else if (isPlayingRef.current && audio.paused && !userMutedRef.current) {
        audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      isPlayingRef.current = false;
      isStartingRef.current = false;
      const audio = audioElRef.current;
      audioElRef.current = null;
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        waitingForGesture,
        toggleMusic,
        startMusic,
        stopMusic,
        startIfAllowed,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}
