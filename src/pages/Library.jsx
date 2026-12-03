import SongCard from "../components/SongCard";
import SongForm from "../components/SongForm";

function Library({ songs, onAddSong, onDeleteSong }) {

    return (
        <div className="page">

            <h1>Mi Biblioteca Musical 🎶</h1>

            <p>
                Administra tus canciones favoritas.
            </p>

            <SongForm onAddSong={onAddSong} />

            <h2>Mis canciones</h2>

            <div className="songs-grid">

                {songs.map((song) => (
                    <SongCard
                        key={song.id}
                        song={song}
                        onDelete={onDeleteSong}
                    />
                ))}

            </div>

            {songs.length === 0 && (
                <p>No tienes canciones registradas.</p>
            )}

        </div>
    );
}

export default Library;