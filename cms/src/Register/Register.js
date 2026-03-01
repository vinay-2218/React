import "./Register.css";

export default function Register() {
  return (
    <div className="register-container">
      <form className="register-box">
        <h2>Register</h2>

        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <input type="password" placeholder="Confirm Password" required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
