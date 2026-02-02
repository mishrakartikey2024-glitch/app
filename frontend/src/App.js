import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import IntelligenceArchive from "./components/IntelligenceArchive";

function App() {
  const Home = () => (
    <IntelligenceArchive />
  );

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;