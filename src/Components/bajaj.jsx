import "../styles/bajaj.css";
import "../styles/Header.css";
import "../styles/Footer.css";

function About() {
  return (
    <div>
     
      {/* CONTENT */}
      <div className="section">
        <h2>What is KTM?</h2>
        <p>
          KTM is a world-famous Austrian motorcycle manufacturer known for
          producing high-performance bikes. KTM is especially popular for its
          racing-oriented motorcycles and its slogan "Ready To Race".
        </p>
      </div>

      <div className="section">
        <h2>History of KTM</h2>
        <p>
          KTM was founded in the year <b>1934</b> by <b>Hans Trunkenpolz</b> in
          <b> Mattighofen, Austria</b>. Initially, the company focused on
          metalworking and motorcycle repairs. Later, KTM started manufacturing
          motorcycles and became a global brand.
        </p>
      </div>

      <div className="section">
        <h2>KTM Vision & Philosophy</h2>
        <p>
          KTM follows the philosophy of innovation, performance, and speed. Every
          KTM bike is designed with racing DNA, modern technology, lightweight
          design, and aggressive styling.It is single cylinder engine.
        </p>
      </div>

      <div className="section">
        <h2>Popular KTM Bike Models</h2>
        <ul>
          <li>KTM Duke Series (125, 200, 250, 390)</li>
          <li>KTM RC Series</li>
          <li>KTM Adventure Series</li>
        </ul>
      </div>
   </div>
  );
}

export default About;
