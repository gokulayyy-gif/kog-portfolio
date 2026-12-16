/**
 * Embeds a YouTube or Vimeo video (or plays an .mp4 directly).
 * Uses youtube-nocookie for privacy and lazy-loads the player.
 */
export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);

  if (url.endsWith(".mp4") || url.endsWith(".webm")) {
    return <video src={url} controls playsInline preload="metadata" className="w-full rounded-3xl bg-surface" aria-label={title} />;
  }

  const src = yt
    ? `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`
    : vimeo
      ? `https://player.vimeo.com/video/${vimeo[1]}?dnt=1`
      : null;
  if (!src) return null;

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-surface">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    </div>
  );
}
