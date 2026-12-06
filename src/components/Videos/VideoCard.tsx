"use client";

import { Video } from "@/sanity/lib/types";

interface VideoCardProps {
  video: Video;
}

// video.youtubeId is meant to be a bare 11-char ID, but it's sometimes
// entered as a full URL (watch/shorts/youtu.be/embed) — handle both so a
// single typo in Studio doesn't break the embed.
function extractYouTubeId(input?: string): string | null {
  if (!input) return null;
  if (/^[\w-]{11}$/.test(input)) return input;
  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) return match[1];
  }
  return null;
}

const CATEGORY_LABELS: Record<string, string> = {
  performances: "Performances",
  clases: "Clases",
  tips: "Tips",
  estudiantes: "Estudiantes",
};

const VideoCard = ({ video }: VideoCardProps) => {
  const youtubeId = extractYouTubeId(video.youtubeId);

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="relative w-full overflow-hidden bg-eva-neutral-900" style={{ aspectRatio: "9 / 16" }}>
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-eva-neutral-500">
            Video no disponible
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1">
        {video.category && CATEGORY_LABELS[video.category] && (
          <span className="w-fit bg-eva-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-eva-accent-700">
            {CATEGORY_LABELS[video.category]}
          </span>
        )}
        <h4 className="m-0 font-sequel text-base font-bold text-eva-text">
          {video.title}
        </h4>
      </div>
    </div>
  );
};

export default VideoCard;
