import { NavLink } from "react-router-dom";
// import profilePic from "../assets/profile.png"; // adjust path as needed
import "../styles/header.css"; // for external styles

function Header() {
  return (
    <header>
      <nav className="navbar">
        <ul className="nav-links">
          <li>
            <NavLink to="/dashboard" activeClassName="active">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/requests/received" activeClassName="active">Request Received</NavLink>
          </li>
          <li>
            <NavLink to="/connections" activeClassName="active">Connections</NavLink>
          </li>
          <li>
            <NavLink to="/login" activeClassName="active">Login</NavLink>
          </li>
            <li>
            <NavLink to="/signup" activeClassName="active">Signup</NavLink>
          </li>
        </ul>
        <div className="profile">
          {/* <img src={profilePic} alt="Profile" /> */}
        </div>
      </nav>
    </header>
  );
}

export default Header;
