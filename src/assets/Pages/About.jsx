import { NavLink } from "react-router-dom";
import "./About.css";

export const About = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About MovieMania 🎬</h1>
        <p>Your one-stop destination for movies, TV shows, and more.</p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          We aim to bring you the latest, top-rated, and most popular movies
          with trailers, reviews, and details — all in one place.
        </p>
      </section>

      <section className="about-features">
        <h2>Features</h2>
        <ul>
          <li>🔍 Search any movie instantly</li>
          <li>⭐ Get IMDb ratings & reviews</li>
          <li>🎞️ Watch trailers & see posters</li>
          <li>📺 Explore top-rated & trending movies</li>
          <li>🌍 Global & local cinema updates</li>
        </ul>
      </section>

      <section className="about-cta">
        <NavLink to="/movie">
          <button className="about-btn">Explore Movies</button>
        </NavLink>
      </section>
    </div>
  );
};
