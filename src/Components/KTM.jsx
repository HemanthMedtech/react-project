import "../styles/KTM.css";
import "../styles/Header.css";
import "../styles/Footer.css";

import engine from "../assets/ktmengine.jpg";
import Break from "../assets/ktmbreakservice.png";
import exhaust from "../assets/ktmexhaust.webp";
import suspension from "../assets/ktmsuspensionimage.jpg";
import frame from "../assets/frame1.jpg";
function KTM() {
  return (
    <>
    
      {/* WELCOME */}
      <h2 className="main-heading">Welcome to KTM</h2>
      <p className="sub-text">
        KTM is a high-performance motorcycle brand known for power,
        speed, and advanced racing technology.
      </p>

      {/* CARD SECTION */}
      <div className="card-container">

        <div className="card">
         <img src= {engine} alt="KTM Engine" />
          <h3>KTM Engine</h3>
          <p>
            KTM engines deliver high power and quick acceleration with
            fuel injection and liquid cooling.
          </p>
        </div>

        <div className="card">
          <img src= {frame} alt="KTM Frame" />
          <h3>Frame</h3>
          <p>
            The lightweight frame holds all components together and
            improves balance and control.
          </p>
        </div>

        <div className="card">
          <img src={exhaust} alt="KTM Exhaust" />
          <h3>Exhaust</h3>
          <p>
            The exhaust system improves performance and produces the
            signature KTM sound.
          </p>
        </div>

        <div className="card">
          <img src={Break} alt="KTM Brakes" />
          <h3>Brakes</h3>
          <p>
            High-performance disc brakes provide strong and reliable stopping power.
          </p>
        </div>

        <div className="card">
          <img src={suspension} alt="KTM Suspension" />
          <h3>Suspension</h3>
          <p>
            Advanced suspension absorbs shocks and ensures a smooth ride on all roads.
          </p>
        </div>

      </div>
    </>
  );
}

export default KTM; 
