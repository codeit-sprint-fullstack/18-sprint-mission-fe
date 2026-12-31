import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Header from "./components/Header";
import { BrowserRouter, Routes, Route } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <h1>랜딩 페이지</h1>
            </>
          }
        />
        <Route path="/items" element={<App />} />
        <Route path="/registration" element={<h1>상품 등록</h1>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
