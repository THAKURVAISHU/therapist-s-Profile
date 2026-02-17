import React from 'react'
import officeImg1 from "../assets/office1.jpg";
import officeImg2 from "../assets/office2.jpg";
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
const OfficePage  = () => {
  return (
    <div>
      <Navbar/>
        <section className="office">
    <div className="container">
      <h2>Our Santa Monica Office</h2>

      <div className="image-grid">
        <img src={officeImg1} alt="Therapy office interior" />
        <img src={officeImg2} alt="Private therapy room" />
      </div>
    </div>
  </section>
  <Footer/>
    </div>
  )
}

export default OfficePage 