import React from "react";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";

const ContactPage = () => {
  return (
    <>
    <Navbar/>
    <div className="contact-page container">
      <h1>Contact Us</h1>
      <div className="contact-grid">

        
        <div className="contact-map">
          <iframe
            title="Santa Monica Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.1234567890!2d-118.491!3d34.0194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bb1234567890%3A0xabcdef1234567890!2sSanta%20Monica%2C%20CA!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <div className="contact-form">
          <form>
            <label>
              Name
              <input type="text" placeholder="Your Name" required />
            </label>

            <label>
              Email
              <input type="email" placeholder="you@example.com" required />
            </label>

            <label>
              Message
              <textarea placeholder="Your message..." required></textarea>
            </label>

            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
    <Footer/>
    </>
  );
};

export default ContactPage;
