import { NavLink } from "react-router-dom";
import "./Home.css";

export const Home = () => {
  return (
    <div className="home-container">
      <div className="home-text">
        <h3>To Watch Latest Movies In HD so you are on the right</h3>
        <h1>
          Unlimited Movies, TV <br /> Shows & More
        </h1>
        <p>
          Discover the Top Rated Movies and Top Earning Movies to Watch. <br />
          Click on the button below and start exploring.
        </p>
        <NavLink to="/movie">
          <button className="home-btn">Search Now</button>
        </NavLink>
      </div>

      
      <div className="home-image-container">
        <NavLink to="/movie">
        <img
          src="./Highest-Grossing-Hollywood-Movies.jpg"
          alt="Movies Banner"
        />
        </NavLink>
      </div>

    </div>
  );
};
