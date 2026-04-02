import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import PostsPage from "./pages/PostsPage";
import DogsPage from "./pages/DogsPage";
import WeatherPage from "./pages/WeatherPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <main className="container main-content">
        <section className="hero">
          <h2>Работа с внешними API</h2>
        </section>

        <Routes>
          <Route path="/" element={<Navigate to="/posts" />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/dogs" element={<DogsPage />} />
          <Route path="/weather" element={<WeatherPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;