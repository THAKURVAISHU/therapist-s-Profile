import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css';
import { HomePage } from './HomePage';
import OfficePage from './page/OfficePage ';
import Servicespage from './page/Servicespage';
import ContactPage from "./page/ContactPage";


function App() {
  return (
    <div className="App">
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/office" element={<OfficePage />} />
        <Route path="/service" element={<Servicespage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
