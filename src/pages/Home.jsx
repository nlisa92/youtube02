import { Link, Outlet } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
        <Link to="/home/search">Поиск</Link>
        <Link to="/home/favorites">Сохранённые запросы</Link>
      </nav>

      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}
