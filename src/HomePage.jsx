import officeImg1 from "./assets/office1.jpg";
import officeImg2 from "./assets/office2.jpg";
import drPhoto from "./assets/doctor.jpg";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";


   export  const HomePage = () => {

const headlineText = "Anxiety & Trauma Therapist in Santa Monica, CA";

const handleConsultClick = () => {

console.log("Consultation button clicked");
};

return (
  <>
  <Navbar/>
<div className="home-wrapper">

  {/* ================= HERO ================= */}
  <section className="hero">
    <div className="container">
      <h1>{headlineText}</h1>

      <p className="subheadline">
        You don’t have to keep holding it all together on your own. In our
        Santa Monica therapy space—or through secure California telehealth—
        you’ll find a calm, collaborative place to slow down and feel more
        grounded each day.
      </p>

      <button
        className="btn-primary"
        onClick={handleConsultClick}
      >
        Schedule a Free 15-Minute Consultation
      </button>
    </div>
  </section>

  {/* ================= DOCTOR ================= */}
  <section className="doctor">
    <div className="container doctor-flex">
      <img
        src={drPhoto}
        alt="Dr. Maya Reynolds"
        className="doctor-img"
      />

      <div>
        <h2>Dr. Maya Reynolds, PsyD</h2>
        <p>
          Licensed Clinical Psychologist in Santa Monica, CA specializing
          in anxiety, trauma, burnout, and perfectionism. Therapy is warm,
          collaborative, and grounded in CBT, EMDR, mindfulness, and
          body-based approaches.
        </p>

      </div>
    </div>
  </section>

  {/* ================= OFFICE ================= */}
  <section className="office">
    <div className="container">
      <h2>Our Santa Monica Office</h2>

      <div className="image-grid">
        <img src={officeImg1} alt="Therapy office interior" />
        <img src={officeImg2} alt="Private therapy room" />
      </div>
    </div>
  </section>

  {/* ================= SERVICES ================= */}
  <section className="services">
    <div className="container">
      <h2>Therapy Services</h2>

      <div className="card">
        <h3>Anxiety Therapy in Santa Monica, CA</h3>
        <p>
          Support for adults experiencing overthinking, panic, and chronic
          worry using CBT, mindfulness, and body-based techniques.
        </p>
      </div>

      <div className="card">
        <h3>Trauma Therapy & EMDR in Santa Monica, CA</h3>
        <p>
          Gentle, paced trauma therapy focused on safety, stabilization,
          and emotional regulation.
        </p>
      </div>

      <div className="card">
        <h3>Burnout & Perfectionism Therapy in Santa Monica, CA</h3>
        <p>
          Therapy for high-achieving adults feeling exhausted by internal
          pressure and chronic stress.
        </p>
      </div>
    </div>
  </section>
{/* contact */}
  <section className="contact">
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
  </section>
</div>
<Footer/>
</>

);
};