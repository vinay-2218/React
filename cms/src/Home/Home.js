import "./Home.css";
import Nav from "../Nav/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <section id="home">
        <div className="content">
          <h2>Built in ’69. Legendary Forever.</h2>
          <p>
            The 1969 Ford Mustang — a symbol of raw American muscle, timeless design, and unstoppable power. Experience the spirit that defined a generation of classic muscle cars.
          </p>

          <p className="subtext">
            Join the Mustang legacy today.
          </p>

          <div className="ex-content">
            <h3>Why the 1969 Mustang is Iconic</h3>
            <ul>
              <li>Powerful V8 engines delivering thrilling performance.</li>
              <li>Classic design with sleek lines and aggressive stance.</li>
              <li>Many legendary models: Mach 1, Boss 302, Boss 429, Grande.</li>
              <li>A cultural icon, featured in movies and car shows worldwide.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
