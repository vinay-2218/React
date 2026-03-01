import Nav from "../Nav/Nav";
import "./Specs.css";

export default function Specs() {
  return (
    <>
    <Nav/>
    <section id="specs" className="specs-section">
      <h2>Performance Specs</h2>
      <img
        src="https://w0.peakpx.com/wallpaper/56/634/HD-wallpaper-1969-mach-i-mustang-ford.jpg"
        alt="1969 Mustang"
        className="mustang-specs-img"/>
    
      <ul className="specs-list">
        <li><strong>Engine:</strong> 5.8L V8</li>
        <li><strong>Horsepower:</strong> 375 HP</li>
        <li><strong>Torque:</strong> 420 lb-ft</li>
        <li><strong>0-60 mph:</strong> 5.7 seconds</li>
        <li><strong>Top Speed:</strong> 145 mph</li>
        <li><strong>Transmission:</strong> 4-speed manual / 3-speed automatic</li>
        <li><strong>Brakes:</strong> Front disc, rear drum</li>
        <li><strong>Fuel Economy:</strong> 12–15 mpg city / 17–19 mpg highway</li>
      </ul>
      
      <p className="specs-note">
        These specs made the 1969 Mustang one of the most powerful and iconic muscle cars of its era.
      </p>
    </section>
    </>
  );
}
