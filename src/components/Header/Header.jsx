import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <Link to="/">
          <h1>SUPER TRUNFO ARENA</h1>
        </Link>
      </div>

      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/jogar">Jogar</Link>
        <Link to="/baralhos">Baralhos</Link>
        <Link to="/ranking">Ranking</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>

      <div className="header-actions">
        <Link to="/login" className="login-button">
          Login
        </Link>
      </div>
    </header>
  );
}

export default Header;
