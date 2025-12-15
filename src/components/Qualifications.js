import "./Qualifications.css";

function Qualifications() {
  const qualifications = [
    "Barangay E-commerse – Web System",
    "WHALESNAP – Mobile App",
    "Face Recognition – Mobile App",
    
  ];

  return (
    <section id="qualifications" className="qualifications">
      <h2>My Projects</h2>

      <div className="qual-grid">
        {qualifications.map((item) => (
          <div className="qual-card" key={item}>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Qualifications;
