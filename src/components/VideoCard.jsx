export default function VideoCard({ video, mode }) {
  const { snippet } = video;

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <img
        src={snippet.thumbnails.medium.url}
        alt={snippet.title}
        style={{ width: mode === "grid" ? "100%" : "200px" }}
      />

      {mode === "list" && (
        <div>
          <h3>{snippet.title}</h3>
          <p>{snippet.channelTitle}</p>
        </div>
      )}
    </div>
  );
}
