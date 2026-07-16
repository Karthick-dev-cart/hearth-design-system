import React from "react";
import ReactDOM from "react-dom/client";
import "@hearth/tokens/css";
import "@hearth/ui/style.css";
import "./App.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
