import "../styles/services.css";
import "../styles/Header.css";
import "../styles/Footer.css";

import service from "../assets/ktmservice.jpg";
import eservice from "../assets/serviceengine.jpg";
import bservice from "../assets/ktmbreakservice.png";
import sparts from "../assets/ktmpartsimage.jpg";
import suspension1 from "../assets/ktmservice.jpg";
function Service() {
  return (
    <div className="service-page">

      {/* COVER SECTION */}
      <div className="cover">
        <div className="cover-text">
          <h2>KTM Bike Services</h2>
          <p>Professional care, tuning & genuine KTM support</p>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="service-cards">

          <div className="service-card">
            <img src={service} alt="General Service" />
            <h3>General Service</h3>
            <p>Complete inspection, oil change, cleaning and tuning.</p>
          </div>

          <div className="service-card">
            <img src= {eservice} alt="Engine Service" />
            <h3>Engine Service</h3>
            <p>Advanced diagnostics and genuine engine maintenance.</p>
          </div>

          <div className="service-card">
            <img src= {bservice} alt="Brake Service" />
            <h3>Brake Service</h3>
            <p>Brake pad replacement and full safety checks.</p>
          </div>

          <div className="service-card">
            <img src= {suspension1} alt="Suspension Service" />
            <h3>Suspension Service</h3>
            <p>Professional suspension tuning for all terrains.</p>
          </div>

          <div className="service-card">
            <img src= {sparts} alt="Spare Parts" />
            <h3>Genuine Spare Parts</h3>
            <p>Original KTM parts for performance and durability.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Service;
