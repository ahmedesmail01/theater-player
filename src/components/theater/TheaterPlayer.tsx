"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize,
} from "lucide-react";
import Curtain from "./Curtain";

interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

interface TheaterPlayerProps {
  currentVideo: Video;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function TheaterPlayer({
  currentVideo,
  onNext,
  onPrev,
}: TheaterPlayerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayToggle = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Wait for curtains to open a bit before playing
      setTimeout(() => {
        setIsPlaying(true);
        videoRef.current?.play();
      }, 800);
    } else {
      if (isPlaying) {
        videoRef.current?.pause();
      } else {
        videoRef.current?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.src = currentVideo.url;
      if (isPlaying) videoRef.current.play();
    }
  }, [currentVideo, isOpen, isPlaying]);

  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
      {/* The Stage / Video Player */}
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        poster={currentVideo.thumbnail}
        onClick={handlePlayToggle}
      />

      {/* Theater Curtains */}
      <Curtain isOpen={isOpen} />

      {/* Opening Prompt - Visible OVER the curtains */}
      {!isOpen && (
        <div className="absolute inset-0 z-[110] flex flex-col items-center justify-center bg-black/5 backdrop-blur-[2px] transition-opacity duration-500">
          <button
            onClick={handlePlayToggle}
            className="px-8 py-4 bg-gold hover:bg-gold/90 text-black font-bold rounded-full transition-all hover:scale-110 active:scale-95 shadow-[0_0_50px_rgba(255,215,0,0.6)] flex items-center gap-2 pointer-events-auto"
          >
            <Play size={24} fill="currentColor" />
            SHOWTIME
          </button>
          <p className="mt-4 text-white font-bold tracking-widest text-sm animate-pulse drop-shadow-md">
            CLICK TO OPEN THE RED CURTAINS
          </p>
        </div>
      )}

      {/* Custom Controls (Always below curtains when open) */}
      {isOpen && (
        <div className="absolute bottom-0 inset-x-0 p-6 bg-linear-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-6">
            <button
              onClick={onPrev}
              className="text-white hover:text-gold transition-colors"
            >
              <SkipBack fill="currentColor" />
            </button>
            <button
              onClick={handlePlayToggle}
              className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full hover:bg-gold transition-all"
            >
              {isPlaying ? (
                <Pause fill="currentColor" />
              ) : (
                <Play fill="currentColor" />
              )}
            </button>
            <button
              onClick={onNext}
              className="text-white hover:text-gold transition-colors"
            >
              <SkipForward fill="currentColor" />
            </button>

            <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
              <div className="h-full bg-gold w-1/3 rounded-full" />
            </div>

            <div className="flex items-center gap-4 text-white">
              <Volume2 size={20} />
              <Maximize size={20} className="ml-2" />
            </div>
          </div>
          <div className="mt-2 text-white/70 text-sm font-medium">
            {currentVideo.title}
          </div>
        </div>
      )}
    </div>
  );
}
