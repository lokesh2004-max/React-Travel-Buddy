
// import React from "react";
// import TravelBuddyWebsite from "./components/TravelBuddyWebsite.jsx";
 

// function App() {
//   return (
//     <div>
//     <TravelBuddyWebsite/>
//    </div>
//   );
// }

// export default App;


//extra

import { Routes, Route, Link } from "react-router-dom";
import TravelBuddyWebsite from "./components/TravelBuddyWebsite";
import TravelBuddyQuiz from "./components/TravelBuddyQuiz";

function App() {
  return (
    <>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<TravelBuddyWebsite />} />
        <Route path="/about" element={<TravelBuddyQuiz />} />
      </Routes>
    </>
  );
}

export default App;
