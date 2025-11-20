import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Homepage from "./components/Homepage/Homepage";
import Software from "./components/Software/Software";
import Tablets from "./components/Tablets/Tablets";
import Boards from "./components/Boards/Boards";
import Network from "./components/Network/Network";
import MiriLearn from "./components/Software/MiriLearn";
import ChikoroAI from "./components/Software/ChikoroAI";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/software" element={<Software />} />
        <Route path="/tablets" element={<Tablets />} />
        <Route path="/boards" element={<Boards />} />
        <Route path="/network" element={<Network />} />
        <Route path="/mirilearn" element={<MiriLearn />} />
        <Route path="/chikoro-ai" element={<ChikoroAI />} />
      </Routes>
    </Router>
  );
}

export default App;
