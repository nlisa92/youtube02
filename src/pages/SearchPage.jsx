import { useDispatch, useSelector } from "react-redux";
import {
  fetchVideos,
  setQuery,
  setViewMode,
} from "../store/slices/searchSlice";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SaveQueryModal from "../components/SaveQueryModal";
import VideoList from "../components/VideoList";

export default function SearchPage() {
  const dispatch = useDispatch();
  const { query, videos, viewMode, loading } = useSelector((s) => s.search);

  const [params] = useSearchParams();
  const [isSaveOpen, setIsSaveOpen] = useState(false);

  // Выполнение сохранённого запроса
  useEffect(() => {
    const q = params.get("q");
    if (q) {
      dispatch(
        fetchVideos({
          query: q,
          maxResults: Number(params.get("maxResults")) || 12,
          order: params.get("order") || undefined,
        }),
      );
    }
  }, [params]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchVideos({ query, maxResults: 12 }));
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => dispatch(setQuery(e.target.value))}
          placeholder="Поиск видео"
        />
        <button type="submit">Найти</button>
        <button type="button" onClick={() => setIsSaveOpen(true)}>
          💾 Сохранить запрос
        </button>
      </form>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => dispatch(setViewMode("list"))}>Список</button>
        <button onClick={() => dispatch(setViewMode("grid"))}>Карточки</button>
      </div>

      {loading && <p>Загрузка...</p>}
      {!loading && <VideoList videos={videos} mode={viewMode} />}

      {isSaveOpen && (
        <SaveQueryModal
          initialQuery={query}
          onClose={() => setIsSaveOpen(false)}
        />
      )}
    </div>
  );
}
