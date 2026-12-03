import { useState } from "react";
import SongCard from "../components/SongCard";

function Home({ songs }) {

    const [search, setSearch] = useState("");

    const filteredSongs = songs.filter((song) =>
        song.title.toLowerCase().includes(search.toLowerCase()) ||
        song.artist.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page">

            <div className="hero">
                <h1>Bienvenido a Kodigo Music 🎧</h1>

                <p>
                    Descubre tu música favorita en un solo lugar.
                </p>
            </div>

            <h2>Explora nuestra música</h2>

            <input
                className="search-input"
                type="text"
                placeholder="Buscar canción o artista..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="songs-grid">

                {filteredSongs.map((song) => (
                    <SongCard
                        key={song.id}
                        song={song}
                    />
                ))}

            </div>

            {filteredSongs.length === 0 && (
                <p>No se encontraron canciones.</p>
            )}

        </div>
    );
}

export default Home;