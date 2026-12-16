import type { VideoMedia } from "@/types";

/** Embedded video, or a placeholder when `src` is not set. */
export function VideoBlock({ video }: { video: VideoMedia }) {
  return (
    <figure>
      {video.src ? (
        <video
          className="aspect-video w-full bg-ink"
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          aria-label={video.title}
        />
      ) : (
        <div
          role="img"
          aria-label={`${video.title} (video placeholder)`}
          className="flex aspect-video w-full flex-col items-center justify-center gap-2 border border-ink/15 bg-ink/[0.045] p-4 text-center"
        >
          <span className="label-mono">Video placeholder</span>
          {video.hint ? <span className="font-mono text-[0.7rem] text-stone break-all">{video.hint}</span> : null}
        </div>
      )}
      {video.caption ? <figcaption className="mt-3 text-sm text-stone">{video.caption}</figcaption> : null}
    </figure>
  );
}
