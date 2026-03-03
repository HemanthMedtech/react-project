import "../styles/models.css";
import "../styles/Header.css";
import "../styles/Footer.css";

import ktm200 from "../assets/ktm 200.jpg";
import duke390 from "../assets/ktm390.webp";
import rc200 from "../assets/rc200.jpg";
import rc390 from "../assets/rc 390.jpg";
import adventure from "../assets/adventure.jpg";
function KTMModels() {
  return (
    <div className="page">

      {/* CONTENT */}
      <section className="content">
        <h2>Popular KTM Bikes</h2>

        <div className="bikes">

          <div className="bike-card">
            <img src= {ktm200}alt="KTM Duke 200" />
            <div className="bike-info">
              <h3>KTM Duke 200</h3>
              <p>
                A lightweight street bike designed for smooth city rides and sharp handling.
              </p>
            </div>
          </div>

          <div className="bike-card">
            <img src={duke390} alt="KTM Duke 390" />
            <div className="bike-info">
              <h3>KTM Duke 390</h3>
              <p>
                A high-performance naked bike with powerful engine and aggressive design.Where it can compatate to the 600cc bikes.
              </p>
            </div>
          </div>

          <div className="bike-card">
            <img src={rc200} alt="KTM RC 200" />
            <div className="bike-info">
              <h3>KTM RC 200</h3>
              <p>
                A fully-faired sports bike built for speed, aerodynamics, and racing feel.
              </p>
            </div>
          </div>

          <div className="bike-card">
            <img src= {rc390} alt="KTM RC 390" />
            <div className="bike-info">
              <h3>KTM RC 390</h3>
              <p>
                Track-focused bike with aggressive posture and strong racing performance.
              </p>
            </div>
          </div>

          <div className="bike-card">
            <img src= {adventure} alt="KTM Adventure 250" />
            <div className="bike-info">
              <h3>KTM Adventure 250</h3>
              <p>
                Built for touring and off-road rides with comfort and durability.
              </p>
            </div>
          </div>

        </div>
      </section>


    </div>
  );
}

export default KTMModels;
