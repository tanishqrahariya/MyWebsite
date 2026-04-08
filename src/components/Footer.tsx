import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-info-logo">
              <span>Tanishq</span>
            </div>
            <p>
              A passionate developer focused on creating innovative and user-friendly web applications.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-links-column">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/skills">Skills</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-links-column">
              <h3>Contact</h3>
              <ul>
                <li><a href="mailto:your.email@example.com">tanishqrahariya30@gmail.com</a></li>
                <li><a href="tel:+1234567890">+91 9116624401</a></li>
                <li>36, Janakpuri 2nd imli phatak, Jaipur</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-social">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" title="GitHub Profile">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/stud-ious" target="_blank" rel="noopener noreferrer" title="LinkedIn Profile">
            <FaLinkedinIn />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" title="Twitter Profile">
            <FaTwitter />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" title="Instagram Profile">
            <FaInstagram />
          </a>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Tanishq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
