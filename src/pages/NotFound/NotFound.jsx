import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-label">PAGE NOT FOUND</span>

        <h1 className="not-found-code">404</h1>

        <h2>You've reached a legal dead end.</h2>

        <p>
          The page you are looking for does not exist or may
          have been moved. Let us guide you back.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-primary">
            Back to Home
          </Link>

          <Link to="/search" className="not-found-secondary">
            Find a Lawyer
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;