
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        {/* CampusBrewery */}
        <div className="footer-brand">
          <h2>CampusBrewery</h2>
          <p>
            Beer by the Books.
          </p>
        </div>

        {/* Contact Us */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Turku University of Applied Sciences</p>
          <p>Lemminkäisenkatu 28-30</p>
          <p>20520 Turku</p>
          <p>Finland</p>
        </div>

        {/* Follow Us */}
        <div className="footer-social">
          <h3>Follow Us</h3>
         <a
            href="https://www.facebook.com/people/Labriikki/100087632467420/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook 
          </a>

          <a
            href="https://www.instagram.com/labriikki/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram 
          </a>

          <a
            href="https://www.youtube.com/channel/UCjb1vLAHPmnYU8uQ53b9D8Q/featured"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube 
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} CampusBrewery.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

