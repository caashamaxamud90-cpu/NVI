const VideoClip = ({ src, poster, title, className = '', style }) => (
  <div className={`group relative overflow-hidden rounded-xl bg-nvi-black shadow-soft ${className}`} style={style}>
    <video
      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nvi-black/70 via-transparent to-transparent" />
    {title ? (
      <p className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white drop-shadow">{title}</p>
    ) : null}
  </div>
);

export default VideoClip;
