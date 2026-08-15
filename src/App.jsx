import construction from "./assets/construction.jpg";
import logo from "./assets/logo.png";
import "./App.css";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          <img src={logo} alt="Construction Pro Logo" />
          <h1>Construction Pro</h1>
        </div>

       <nav>
  <a href="#accueil">Accueil</a>
  <a href="#services">Services</a>
  <a href="#realisations">Réalisations</a>
  <a href="#contact">Contact</a>
</nav>
      </header>

      {/* HERO */}
     <div className="hero" id="accueil">
        <img
          src={construction}
          alt="Construction"
          className="hero-image"
        />
      </div>

      {/* ABOUT */}
      <section className="about">
        <div className="container">
          <h2>À propos de nous</h2>

          <p>
            Nous sommes une équipe de professionnels spécialisés dans la construction, la rénovation ainsi que les aménagements intérieurs et extérieurs.
          </p>

          <p>
            Nous réalisons des projets de qualité avec des matériaux durables et le respect des délais.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
  <h2>Nos services</h2>

  <div className="services-container">

    <div className="service-card">
      <h3>🏗️ Construction de maisons</h3>
      <p>Nous construisons des maisons modernes, sûres et durables.</p>
    </div>

    <div className="service-card">
      <h3>🛠️ Rénovation</h3>
      <p>Nous rénovons des appartements et maisons avec un haut niveau de qualité.</p>
    </div>

    <div className="service-card">
      <h3>🎨 Design intérieur</h3>
      <p>Nous créons des espaces modernes et élégants adaptés à vos besoins.</p>
    </div>

  </div>
</section>

      {/* GALLERY */}
      <section className="gallery-section" id="realisations">
        <h2>Nos réalisations</h2>

        <div className="gallery-grid">

          <div className="gallery-item">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd" alt="" />
          </div>

          <div className="gallery-item">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="" />
          </div>

          <div className="gallery-item">
            <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc" alt="" />
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <h2>Pourquoi nous choisir ?</h2>

        <div className="why-container">

          <div className="why-card">
            <h3>🏗️ Expérience</h3>
            <p>Plus de 10 ans d'expérience dans la construction et la rénovation.</p>
          </div>

          <div className="why-card">
            <h3>⭐ Qualité</h3>
            <p>Nous utilisons des matériaux de haute qualité pour chaque projet.</p>
          </div>

          <div className="why-card">
            <h3>⏱️ Respect des délais</h3>
            <p>Nous terminons les travaux dans les délais convenus.</p>
          </div>

          <div className="why-card">
            <h3>🤝 Confiance</h3>
            <p>Votre satisfaction est notre priorité absolue.</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <button>Contactez-nous</button>

        <p>📞 <a href="tel:+33782531124">+33 78 253 11 24</a></p>

        <p>
          📧 <a href="mailto:cristianlisnic3@gmail.com">
            cristianlisnic3@gmail.com
          </a>
        </p>

        <p>
          🟢 <a
            href="https://wa.me/33782531124"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </p>

        <p>📍 France</p>

        <div className="map-container">
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps?q=Paris,France&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2026 Entreprise de Construction
      </footer>

    </div>
  );
}

export default App;