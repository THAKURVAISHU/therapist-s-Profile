import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <div className="footer-about">
          <h3>Dr. Maya Reynolds, PsyD</h3>
          <p>Licensed Clinical Psychologist in Santa Monica, CA specializing in anxiety, trauma, burnout, and perfectionism.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/service">Services</a></li>
            <li><a href="/office">Office</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Santa Monica, CA</p>
          <p>Email: info@drmayatherapy.com</p>
          <p>Phone: (310) 555-1234</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Dr. Maya Reynolds. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
