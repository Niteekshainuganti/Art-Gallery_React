import React from "react";
import { Routes, Route } from "react-router-dom";

// Component Imports
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Admin from "./components/Admin";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";


// Stylesheet Import
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <Navbar />
      
      <Routes>
        <Route 
          path="/" 
          element={<Hero />} 
        />
        
        <Route 
          path="/gallery" 
          element={<Gallery />} 
        />
        
        <Route 
          path="/about" 
          element={<About />} 
        />
        
        <Route 
          path="/contact" 
          element={<Contact />} 
        />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="*" 
          element={
            <div style={{ textAlign: "center", padding: "100px" }}>
              <h1>404 Page Not Found</h1>
            </div>
          } 
        />
      </Routes>
      
      <Footer />
    </ErrorBoundary>
  );
}

export default App;


