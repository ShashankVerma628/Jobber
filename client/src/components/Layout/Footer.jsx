import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-inner">
      <p>&copy; {new Date().getFullYear()} Jobber</p>
      <nav aria-label="Footer">
        <Link to="/">Find a job</Link>
        <Link to="/why-jobber">Why Jobber</Link>
        <Link to="/client/login">Post a job</Link>
        <a href="tel:+917017293453">Support: +91 70172 93453</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
