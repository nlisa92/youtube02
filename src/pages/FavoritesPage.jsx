import { useState, useEffect } from "react";
import { getUserQueries, saveUserQueries } from "../utils/savedQueries";
import SaveQueryModal from "../components/SaveQueryModal";
import { useNavigate } from "react-router-dom";

export default function FavoritesPage() {
  const email = "defaultUser"; // без регистрации
  const [queries, setQueries] = useState([]);
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQueries(getUserQueries(email));
  }, []);

  const handleDelete = (id) => {
    const updated = queries.filter((q) => q.id !== id);
    setQueries(updated);
    saveUserQueries(email, updated);
  };

  const handleRun = (q) => {
    const params = new URLSearchParams({
      q: q.query,
      maxResults: q.maxResults,
      order: q.order || "",
    });
    navigate("/home/search?" + params.toString());
  };

  return (
    <div>
      <h1>Сохранённые запросы</h1>

      {queries.map((q) => (
        <div key={q.id} style={{ marginBottom: "10px" }}>
          <strong>{q.name}</strong> — {q.query}
          <button onClick={() => handleRun(q)}>Выполнить</button>
          <button onClick={() => setEditing(q)}>Редактировать</button>
          <button onClick={() => handleDelete(q.id)}>Удалить</button>
        </div>
      ))}

      {editing && (
        <SaveQueryModal
          editQuery={editing}
          onClose={() => {
            setEditing(null);
            setQueries(getUserQueries(email));
          }}
        />
      )}
    </div>
  );
}
