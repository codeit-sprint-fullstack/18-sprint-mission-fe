import { Link } from "react-router";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./LandingPage.css";
import hero from "../assets/landing/hero.png";

function LandingPage() {
  return (
    <>
      <Header />
      <main className="landing">
        <section className="hero">
          <div className="inner">
            <div className="hero-text">
              <h1>
                일상의 모든 물건을
                <br />
                거래해 보세요
              </h1>
              <Link to="/items" className="btn btn-items">
                구경하러 가기
              </Link>
            </div>
            <img src={hero} alt="" className="hero-img" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default LandingPage;
