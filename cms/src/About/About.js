import Nav from "../Nav/Nav";
import "./About.css";

export default function About() {
  return (
    <>
      <Nav />
      <section id="about-hero" className="about-hero">
        <h1>The Legend of the 1969 Mustang</h1>
        <p>
          The 1969 Mustang marked a bold evolution in muscle car history. With aggressive styling, wider stance, and powerful V8 engines, it became an instant icon on streets and tracks alike.
        </p>
        <img
          src="https://w0.peakpx.com/wallpaper/56/634/HD-wallpaper-1969-mach-i-mustang-ford.jpg"
          alt="1969 Mustang"
          className="mustang-img"/>
      </section>

      <section id="features" className="about-features">
        <h2>Key Features</h2>
        <ul>
          <li>Powerful V8 engine options</li>
          <li>Aggressive fastback styling</li>
          <li>Wide performance stance for stability</li>
          <li>Iconic muscle car design</li>
        </ul>
      </section>

      <section id="history" className="about-history">
        <h2>Historical Significance</h2>
        <p>
          The 1969 Mustang wasn't just a car—it was a cultural phenomenon. It appeared in movies, races, and became the dream car for enthusiasts. Its influence is still felt in modern Mustang designs today.
        </p>
      </section>
    </>
  );
}
