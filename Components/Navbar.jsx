import { profile } from "../Data/Site";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo">
          {profile.name.split(" ")[0]}
          <span>Parveen</span>
        </a>

        <nav>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-btn">
          Hire Me
        </a>
      </div>
    </header>
  );
}