"use client";

import { Play } from "lucide-react";

interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
}

interface PlaylistProps {
  videos: Video[];
  currentVideoId: string;
  onSelect: (video: Video) => void;
}

export default function Playlist({
  videos,
  currentVideoId,
  onSelect,
}: PlaylistProps) {
  return (
    <div className="w-full lg:w-80 flex flex-col gap-4">
      <h2 className="text-xl font-bold text-gold tracking-tight flex items-center gap-2">
        UP NEXT
        <span className="text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded-full uppercase tracking-widest">
          Theater Selection
        </span>
      </h2>

      <div className="flex flex-col gap-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
        {videos.map((video) => (
          <button
            key={video.id}
            onClick={() => onSelect(video)}
            className={`flex items-start gap-3 p-3 rounded-xl transition-all text-left ${
              video.id === currentVideoId
                ? "bg-white/10 border border-white/20 shadow-lg ring-1 ring-gold/20"
                : "hover:bg-white/5 border border-transparent hover:border-white/10"
            }`}
          >
            <div className="relative w-24 aspect-video rounded-lg overflow-hidden shrink-0">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              {video.id === currentVideoId && (
                <div className="absolute inset-0 bg-gold/40 flex items-center justify-center">
                  <Play size={16} fill="black" className="text-black" />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <h3
                className={`text-sm font-bold truncate ${
                  video.id === currentVideoId ? "text-gold" : "text-white/90"
                }`}
              >
                {video.title}
              </h3>
              <p className="text-[11px] text-white/50 font-medium">
                {video.duration} • Cinema Quality
              </p>
            </div>
          </button>
        ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 215, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
