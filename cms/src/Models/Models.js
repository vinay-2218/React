import Nav from "../Nav/Nav";
import "./Models.css";

export default function Models() {
  return (
    <>
      <Nav />
      <section className="models-section">
        <h2>Popular Mustang Models</h2>

        <div className="cards">

          <div className="card">
            <img 
              src="https://en.wheelz.me/wp-content/uploads/2024/04/1970-Ford-Mustang-Mach-10.webp" 
              alt="Mustang Mach 1" 
            />
            <h3>Mustang Mach 1</h3>
            <p>High-performance muscle car with aggressive styling and powerful V8 engine.</p>
          </div>

          <div className="card">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9nM1XPv9BriVfzZOZV-LAlqhq0JioO9WUTw&s" 
              alt="Mustang Boss 302" 
            />
            <h3>Mustang Boss 302</h3>
            <p>Track-focused classic with a legendary 302ci engine built for speed and handling.</p>
          </div>

          <div className="card">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/f/f4/BOSS429.JPG" 
              alt="Mustang Boss 429" 
            />
            <h3>Mustang Boss 429</h3>
            <p>Rare and powerful, famous for its massive 429 V8 and racing pedigree.</p>
          </div>

          <div className="card">
            <img 
              src="https://www.motowag.com/wp-content/uploads/2023/01/1969-ford-mustang.jpg" 
              alt="Mustang Grande" 
            />
            <h3>Mustang Grande</h3>
            <p>Luxury-oriented model with elegant styling and comfortable interior.</p>
          </div>

        </div>
      </section>
    </>
  );
}
