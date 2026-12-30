import { Outlet } from "react-router";
import Header from "../components/Header";

import "../styles/MainLayout.css";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
