import movies from "../data/movies";

function MovieList() {
  return (
    <div style={{ backgroundColor: "#f5ede0", minHeight: "100vh", padding: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1a1a1a", marginBottom: "24px" }}>
        Movie List Section
      </h1>

      {movies.map((item) => (
        <div
          key={item.title}
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            padding: "16px",
            marginBottom: "20px",
            display: "flex",
            gap: "16px",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 }}
          />

          <div style={{ color: "#1a1a1a", fontSize: "14px", lineHeight: "1.8" }}>
            <p><strong>Title:</strong> {item.title}</p>
            <p><strong>Year:</strong> {item.year}</p>
            <p><strong>Runtime:</strong> {item.runtime}</p>
            <p style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
              <strong>Genres:</strong>
              {item.genres.map((genre) => (
                <span
                  key={genre}
                  style={{
                    backgroundColor: "#f4a98a",
                    color: "#5a2a0a",
                    borderRadius: "20px",
                    padding: "2px 10px",
                    fontSize: "12px",
                    fontWeight: "500",
                  }}
                >
                  {genre}
                </span>
              ))}
            </p>
            <p><strong>IMDB Ratings:</strong> {item.imdbRating}</p>
            <p><strong>IMDB Votes:</strong> {item.imdbVotes}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
