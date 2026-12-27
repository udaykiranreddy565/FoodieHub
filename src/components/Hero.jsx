
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="hero-tagline">
          AUTHENTIC JAPANESE CUISINE
        </p>

        <h1>
          Discover the
          <br />
          Taste of <span>Japan.</span>
        </h1>

        <p>
          Experience authentic Japanese flavours,
          freshly prepared and delivered straight
          to your doorstep.
        </p>

        <Link to="/menu" className="order-btn">
          Explore Our Menu
        </Link>

      </div>
    </section>
  );
}

export default Hero;
