import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home";
import Game from "./pages/Game";
import DeckBuilder from "./pages/DeckBuilder";
import Ranking from "./pages/Ranking";
import About from "./pages/About";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jogar" element={<Game />} />
        <Route path="/baralhos" element={<DeckBuilder />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/sobre" element={<About />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
