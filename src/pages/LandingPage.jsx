import { Link } from "react-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeatureSection from "@/components/FeatureSection";

import "./LandingPage.css";
import hero from "@/assets/landing/hero.png";
import feature1 from "@/assets/landing/feature1.png";
import feature2 from "@/assets/landing/feature2.png";
import feature3 from "@/assets/landing/feature3.png";
import banner from "@/assets/landing/banner.png";

function LandingPage() {
  return (
    <>
      <Header />
      <main className="landing">
        <section className="hero">
          <div className="inner">
            <div className="hero-text">
              <h1>
                일상의 모든 물건을{" "}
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
        <FeatureSection
          image={feature1}
          label="Hot item"
          title={
            <>
              인기 상품을{" "}
              <br />
              확인해 보세요
            </>
          }
          description={
            <>
              가장 HOT한 중고거래 물품을
              <br />
              판다 마켓에서 확인해 보세요
            </>
          }
        />
        <FeatureSection
          image={feature2}
          label="Search"
          title={
            <>
              구매를 원하는{" "}
              <br />
              상품을 검색하세요
            </>
          }
          description={
            <>
              구매하고 싶은 물품은 검색해서
              <br />
              쉽게 찾아보세요
            </>
          }
          isReverse
        />
        <FeatureSection
          image={feature3}
          label="Register"
          title={
            <>
              판매를 원하는{" "}
              <br />
              상품을 등록하세요
            </>
          }
          description={
            <>
              어떤 물건이든 판매하고 싶은 상품을
              <br />
              쉽게 등록하세요
            </>
          }
        />
        <section className="banner">
          <div className="inner">
            <div className="banner-text">
              <h2>
                믿을 수 있는
                <br />
                판다마켓 중고 거래
              </h2>
            </div>
            <img src={banner} alt="" className="banner-img" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default LandingPage;
