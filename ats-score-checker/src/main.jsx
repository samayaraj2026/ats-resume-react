import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { CandidateProvider } from "./context/CandidateContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CandidateProvider>
        <App />
      </CandidateProvider>
    </BrowserRouter>
  </React.StrictMode>
);
