import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Applayout from "./layout/AppLayout";
import MoviePage from "./pages/Movies/MoviePage";
import MovieDetailPage from "./pages/MovieDetail/MovieDetailPage";
import Homepage from "./pages/Homepage/Homepage";
import MovieLink from "./pages/MovieLink/MovieLink";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Applayout />}>
        <Route index element={<Homepage />} />
        <Route path="/movie/:movie_id" element={<MovieLink />} />

        <Route path="movies">
          <Route index element={<MoviePage />} />

          <Route path=":id" element={<MovieDetailPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
