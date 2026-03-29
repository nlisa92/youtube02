import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import SearchPage from "./pages/SearchPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home/search" replace />} />

      <Route path="/home/" element={<Home />}>
        <Route path="search" element={<SearchPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/home/search" replace />} />
    </Routes>
  );
}

export default App;
