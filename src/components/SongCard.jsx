function SongCard({ song, onDelete }) {
    return (
        <div className="song-card">

            <div className="song-icon">
                🎵
            </div>

            <h3>{song.title}</h3>

            <p>{song.artist}</p>

            <span className="genre">
                {song.genre}
            </span>

            {onDelete && (
                <button
                    className="delete-btn"
                    onClick={() => onDelete(song.id)}
                >
                    Eliminar
                </button>
            )}

        </div>
    );
}

export default SongCard;