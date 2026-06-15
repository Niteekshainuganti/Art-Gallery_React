import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ArtProvider } from "./context/ArtContext"; 
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ArtProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ArtProvider>
  </React.StrictMode>
);