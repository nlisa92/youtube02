import VideoCard from "./VideoCard";

export default function VideoList({ videos, mode }) {
  if (!videos.length) return <p>Нет результатов</p>;

  const isGrid = mode === "grid";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isGrid ? "repeat(4, 1fr)" : "1fr",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {videos.map(v => (
        <VideoCard key={v.id.videoId} video={v} mode={mode} />
      ))}
    </div>
  );
}
