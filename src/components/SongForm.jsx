import { useState } from "react";

function SongForm({ onAddSong }) {

    // Estados del formulario
    const [title, setTitle] = useState("");
    const [artist, setArtist] = useState("");
    const [genre, setGenre] = useState("");

    // Estado para mostrar errores
    const [error, setError] = useState("");

    // Funcion para guardar una cancion
    const handleSubmit = (e) => {

        e.preventDefault();

        // Validar que los campos no esten vacios
        if (
            !title.trim() ||
            !artist.trim() ||
            !genre.trim()
        ) {
            setError("Todos los campos son obligatorios");
            return;
        }

        // Crear objeto de nueva cancion
        const newSong = {
            id: crypto.randomUUID(),
            title: title.trim(),
            artist: artist.trim(),
            genre: genre.trim()
        };

        // Enviar cancion al componente padre
        onAddSong(newSong);

        // Limpiar formulario
        setTitle("");
        setArtist("");
        setGenre("");

        // Limpiar errores
        setError("");
    };

    return (
        <div className="form-container">

            <h2>Agregar nueva canción 🎵</h2>

            <form onSubmit={handleSubmit}>

                {/* Nombre de la cancion */}
                <input
                    type="text"
                    placeholder="Nombre de la canción"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                {/* Nombre del artista */}
                <input
                    type="text"
                    placeholder="Nombre del artista"
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                />

                {/* Genero musical */}
                <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                >
                    <option value="">
                        Selecciona un género
                    </option>

                    <option value="Pop">Pop</option>
                    <option value="Rock">Rock</option>
                    <option value="Reggaeton">Reggaeton</option>
                    <option value="Electronica">Electrónica</option>
                    <option value="Salsa">Salsa</option>

                </select>

                {/* Mostrar mensaje de error */}
                {error && (
                    <p className="error">{error}</p>
                )}

                {/* Boton para agregar */}
                <button type="submit">
                    Agregar canción
                </button>

            </form>

        </div>
    );
}

export default SongForm;