import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <div className="loginform">
      <form id="content">
        <label>Mail:</label>
        <input type="email" placeholder="Enter your email" /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter your password" /><br /><br />

        <Link to="/home" className="login">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          New User? Register
        </Link>
      </form>
    </div>
  );
}
