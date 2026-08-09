import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { tracks } from '../data/tracks';

interface PlayerState {
  activeIndex: number;
  isPlaying: boolean;
  progress: number;
  duration: number;
  track: (typeof tracks)[number];
  selectTrack: (i: number) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seekTo: (t: number) => void;
}

const PlayerContext = createContext<PlayerState | null>(null);

const DEFAULT_INDEX = 1; // "Khat" — the track shown by default in the deck

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(DEFAULT_INDEX);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audioRef.current = audio;
    const onTime = () => setProgress(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 30);
    const onEnded = () => setActiveIndex((i) => (i + 1) % tracks.length);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = tracks[activeIndex].previewUrl;
    setProgress(0);
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }, [isPlaying]);

  function selectTrack(i: number) {
    setActiveIndex(i);
    setIsPlaying(true);
  }
  function togglePlay() {
    setIsPlaying((p) => !p);
  }
  function next() {
    selectTrack((activeIndex + 1) % tracks.length);
  }
  function prev() {
    selectTrack((activeIndex - 1 + tracks.length) % tracks.length);
  }
  function seekTo(t: number) {
    if (audioRef.current) audioRef.current.currentTime = t;
  }

  return (
    <PlayerContext.Provider
      value={{
        activeIndex,
        isPlaying,
        progress,
        duration,
        track: tracks[activeIndex],
        selectTrack,
        togglePlay,
        next,
        prev,
        seekTo,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}
