"use client";

import { useState } from "react";
import TheaterPlayer from "@/components/theater/TheaterPlayer";
import Playlist from "@/components/playlist/Playlist";

const SAMPLE_VIDEOS = [
  {
    id: "1",
    title: "The Midnight Orchestration",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800",
    duration: "10:34",
  },
  {
    id: "2",
    title: "Shadows of the Proscenium",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1503095396549-807759c4bc0e?auto=format&fit=crop&q=80&w=800",
    duration: "12:15",
  },
  {
    id: "3",
    title: "Ethereal Performance",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1514302240736-b1fee5985889?auto=format&fit=crop&q=80&w=800",
    duration: "08:45",
  },
  {
    id: "4",
    title: "Velvet Reflections",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=800",
    duration: "15:20",
  },
];

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState(SAMPLE_VIDEOS[0]);

  const handleNext = () => {
    const currentIndex = SAMPLE_VIDEOS.findIndex(
      (v) => v.id === currentVideo.id,
    );
    const nextIndex = (currentIndex + 1) % SAMPLE_VIDEOS.length;
    setCurrentVideo(SAMPLE_VIDEOS[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = SAMPLE_VIDEOS.findIndex(
      (v) => v.id === currentVideo.id,
    );
    const prevIndex =
      (currentIndex - 1 + SAMPLE_VIDEOS.length) % SAMPLE_VIDEOS.length;
    setCurrentVideo(SAMPLE_VIDEOS[prevIndex]);
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center py-12 px-4 lg:px-12">
      {/* Header section */}
      <div className="w-full max-w-7xl mb-12 text-center lg:text-left">
        <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter text-gold mb-2 drop-shadow-lg">
          THEATER PLAYER
        </h1>
        <p className="text-white/40 font-medium tracking-widest uppercase text-xs lg:text-sm">
          Experience Cinema From The Comfort Of Your Screen
        </p>
      </div>

      {/* Main Content: Player + Playlist */}
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-1 w-full order-1 lg:order-1">
          <TheaterPlayer
            currentVideo={currentVideo}
            onNext={handleNext}
            onPrev={handlePrev}
          />

          <div className="mt-8 p-6 glass rounded-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold tracking-tight text-white capitalize">
                {currentVideo.title}
              </h1>
              <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-bold border border-gold/20">
                4K HDR
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-3xl">
              Immerse yourself in this stunning performance, captured with
              high-fidelity acoustics and cinematic visuals. The theater
              experience is reimagined for the digital age, bringing the magic
              of the stage directly to you.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-auto order-2 lg:order-2">
          <Playlist
            videos={SAMPLE_VIDEOS}
            currentVideoId={currentVideo.id}
            onSelect={setCurrentVideo}
          />
        </div>
      </div>

      {/* Decorative Floor Reflection */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-linear-to-t from-gold/5 to-transparent pointer-events-none -z-10" />
    </main>
  );
}
