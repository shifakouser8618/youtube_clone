// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import VideoDetails from "./pages/VideoDetails";
import SearchResults from "./pages/SearchResults";
import CategoryPage from "./pages/CategoryPage";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <div className="d-flex">
          <Sidebar />
          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/video/:id" element={<VideoDetails />} />
              <Route path="/search/:query" element={<SearchResults />} />
              <Route path="/:category" element={<CategoryPage />} />
            </Routes>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;