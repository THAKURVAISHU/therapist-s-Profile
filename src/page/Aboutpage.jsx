import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

const Aboutpage = () => {
  return (
    <div>
        <Navbar/>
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
<Footer/>
    </div>
  )
}

export default Aboutpage