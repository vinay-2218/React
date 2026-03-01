import { Link } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  return (
    <nav>
      <ul>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/specs">Specs</Link></li>
        <li><Link to="/models">Models</Link></li>
      </ul>
    </nav>
  );
}
