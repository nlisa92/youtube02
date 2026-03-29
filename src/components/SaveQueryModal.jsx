import { useState } from "react";
import { getUserQueries, saveUserQueries } from "../utils/savedQueries";

export default function SaveQueryModal({ initialQuery, onClose, editQuery }) {
  const email = "defaultUser";

  const [name, setName] = useState(editQuery?.name || "");
  const [query, setQuery] = useState(editQuery?.query || initialQuery);
  const [order, setOrder] = useState(editQuery?.order || "");
  const [maxResults, setMaxResults] = useState(editQuery?.maxResults || 12);

  const isEdit = Boolean(editQuery);

  const handleSubmit = e => {
    e.preventDefault();

    const list = getUserQueries(email);
    let updated;

    if (isEdit) {
      updated = list.map(item =>
        item.id === editQuery.id
          ? { ...item, name, query, order, maxResults }
          : item
      );
    } else {
      updated = [
        ...list,
        {
          id: Date.now(),
          name,
          query,
          order,
          maxResults,
        },
      ];
    }

    saveUserQueries(email, updated);
    onClose();
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <h2>{isEdit ? "Редактировать" : "Сохранить запрос"}</h2>

        <label>
          Запрос
          <input value={query} disabled={!isEdit} />
        </label>

        <label>
          Название
          <input value={name} onChange={e => setName(e.target.value)} required />
        </label>

        <label>
          Сортировать по
          <select value={order} onChange={e => setOrder(e.target.value)}>
            <option value="">Не выбрано</option>
            <option value="date">date</option>
            <option value="rating">rating</option>
            <option value="relevance">relevance</option>
            <option value="title">title</option>
            <option value="videoCount">videoCount</option>
            <option value="viewCount">viewCount</option>
          </select>
        </label>

        <label>
          Максимум (0–50)
          <input
            type="number"
            min="0"
            max="50"
            value={maxResults}
            onChange={e => setMaxResults(Number(e.target.value))}
          />
        </label>

        <button type="submit">Сохранить</button>
        <button type="button" onClick={onClose}>
          Отмена
        </button>
      </form>
    </div>
  );
}
