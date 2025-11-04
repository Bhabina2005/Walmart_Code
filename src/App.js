import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";

// export default function App() {
//   return (
//     <Router>
//       <nav style={{ margin: 10 }}>
//         <Link to="/" style={{ marginRight: 10 }}>Home</Link>
//         <Link to="/about" style={{ marginRight: 10 }}>About</Link>
//         <Link to="/contact" style={{ marginRight: 10 }}>Contact</Link>
//         <Link to="/careers">Careers</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/careers" element={<Careers />} />
//       </Routes>
//     </Router>
//   );
// }

import Navbar from "./Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </Router>
  );
}

export default App;