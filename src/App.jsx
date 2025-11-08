import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
// import GameSelection from './pages/GameSelection.jsx';
// import SimpleGame from './pages/SimpleGame.jsx';

export default function Board() {
  return (
    <Router>
      <Routes>
        <Route path ="/" element={<LandingPage />} />
        {/* <Route path ="/select" element={<GameSelection />} />
        <Route path ="/simple" element={<SimpleGame />} /> */}
      </Routes>
    </Router>
  );
}
