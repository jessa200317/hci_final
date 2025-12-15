import "./Navbar.css";
import { 
  FaHome, 
  FaUser, 
  FaProjectDiagram, 
  FaCode, 
  FaEnvelope,
  
  FaClipboardList   // Qualifications icon
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Portfolio</h2>

      <ul className="nav-links">
        <li><a href="#hero"><FaHome /> Home</a></li>
        <li><a href="#about"><FaUser /> About</a></li>
        <li><a href="#projects"><FaProjectDiagram /> Achievements</a></li>
        <li><a href="#skills"><FaCode /> Skills</a></li>
        
        <li><a href="#qualifications"><FaClipboardList /> Projects</a></li>
        <li><a href="#contact"><FaEnvelope /> Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
