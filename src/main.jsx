import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import RegistrationPage from "@/pages/RegistrationPage";
import ItemPage from "@/pages/ItemPage";
import "./index.css";

import App from "./App";
import LandingPage from "@/pages/LandingPage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/items" element={<App />} />
        <Route path="/registration" element={<RegistrationPage />} />
        <Route path="/items/:id" element={<ItemPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
