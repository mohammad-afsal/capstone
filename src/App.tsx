import { Routes, Route } from "react-router-dom";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import Navbar from "./components/Navbar";
import CursorGlow from "./components/CursorGlow";
import StarField from "./components/StarField";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Exhibitions from "./pages/services/Exhibitions";
import Conferences from "./pages/services/Conferences";
import B2BEvents from "./pages/services/B2BEvents";
import CustomTrainings from "./pages/services/CustomTrainings";
import CXOBoardrooms from "./pages/services/CXOBoardrooms";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <StarField />
      <CursorGlow />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/exhibitions" element={<Exhibitions />} />
        <Route path="/services/conferences" element={<Conferences />} />
        <Route path="/services/b2b-events" element={<B2BEvents />} />
        <Route
          path="/services/custom-trainings"
          element={<CustomTrainings />}
        />
        <Route path="/services/cxo-boardrooms" element={<CXOBoardrooms />} />
      </Routes>
    </div>
  );
}

export default App;
