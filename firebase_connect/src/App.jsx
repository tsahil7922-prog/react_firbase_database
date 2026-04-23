import { useState } from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Write from "./components/Write";
import Read from "./components/Read";
import Update from "./components/Update";
import UpdateWrite from "./components/UpdateWrite";
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/write" element={<Write />} />
          <Route path="/read" element={<Read />} />
          <Route path="/updateread" element={<Update />} />
          <Route path="/updatewrite/:fruitId" element={<UpdateWrite />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
