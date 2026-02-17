import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

const Servicespage = () => {
  return (
   <>
   <Navbar/>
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
   <Footer/>
   </>
  )
}

export default Servicespage