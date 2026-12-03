import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";

import "./App.css";

function App() {

  const [songs, setSongs] = useState(() => {

    try {
      const savedSongs = localStorage.getItem("songs");

      if (savedSongs !== null) {
        const parsedSongs = JSON.parse(savedSongs);

        if (Array.isArray(parsedSongs)) {
          return parsedSongs;
        }
      }
    } catch (error) {
      console.error("Error al cargar canciones:", error);
    }

    return [
      {
        id: "1",
        title: "Blinding Lights",
        artist: "The Weeknd",
        genre: "Pop"
      },
      {
        id: "2",
        title: "Shape of You",
        artist: "Ed Sheeran",
        genre: "Pop"
      },
      {
        id: "3",
        title: "Viva La Vida",
        artist: "Coldplay",
        genre: "Rock"
      },
      {
        id: "4",
        title: "Despacito",
        artist: "Luis Fonsi",
        genre: "Reggaeton"
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem("songs", JSON.stringify(songs));
    } catch (error) {
      console.error("Error al guardar canciones:", error);
    }
  }, [songs]);

  const addSong = (newSong) => {
    setSongs((previousSongs) => [
      ...previousSongs,
      newSong
    ]);
  };

  const deleteSong = (id) => {
    setSongs((previousSongs) =>
      previousSongs.filter((song) => song.id !== id)
    );
  };

  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home songs={songs} />}
        />

        <Route
          path="/biblioteca"
          element={
            <Library
              songs={songs}
              onAddSong={addSong}
              onDeleteSong={deleteSong}
            />
          }
        />

        <Route
          path="*"
          element={
            <div className="page">
              <h1>Página no encontrada</h1>
              <p>La ruta solicitada no existe.</p>
            </div>
          }
        />

      </Routes>
    </>
  );
}

export default App;