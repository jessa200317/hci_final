import "./Hero.css";
import profilePic from "./A.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-image">
        <img src={profilePic} alt="Jessa Mae Amora" className="profile-pic" />
      </div>
      <div className="hero-text">
        <h1>Hola, I'm <span>Jessa Mae Amora</span></h1>
        <p>A highly motivated Computer Science student with a strong interest in building intuitive mobile apps, responsive web experiences, and end-to-end system architectures.</p>
        <a href="#projects" className="btn">View My Achievements</a>
      </div>
    </section>
  );
}

export default Hero;
