import { Link } from "react-router-dom";

function Header(props) {
  return (
    <div>
      <div className="header">
        <h1>{props.title}</h1>
        <p>{props.tagline}</p>
        <p>{props.name}</p>
      </div>

      <div className="navbar">
        <Link to="/">Home</Link>{" | "}
        <Link to="/about">About</Link>{" | "}
        <Link to="/models">Models</Link>{" | "}
        <Link to="/services">Service</Link>{ " |"}
        <Link to="/contact">contact us</Link>
      </div>
    </div>
  );
}

export default Header;
