
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container" style={{ textAlign: "center", padding: "100px 15px" }}>
      <h1 style={{ fontSize: "80px", color: "#ff6b35" }}>
        404
      </h1>

      <h2>Page introuvable</h2>

      <p className="message">
        Désolé, la page que vous cherchez n'existe pas.
      </p>

      <Link to="/" className="primary-btn">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
