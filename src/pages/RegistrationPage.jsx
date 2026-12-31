import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./RegistrationPage.css";

function RegistrationPage() {
  return (
    <>
      <Header />
      <main>
        <form className="registration">
          <div className="registration-head">
            <h1>상품 등록하기</h1>
            <button className="btn btn-submit">등록</button>
          </div>

          <div className="field">
            <label htmlFor="name">상품명</label>
            <input id="name" placeholder="상품명을 입력해주세요" />
          </div>

          <div className="field">
            <label htmlFor="description">상품 소개</label>
            <textarea id="description" placeholder="상품 소개를 입력해주세요" />
          </div>

          <div className="field">
            <label htmlFor="price">판매가격</label>
            <input id="price" placeholder="판매 가격을 입력해주세요" />
          </div>

          <div className="field">
            <label htmlFor="tags">태그</label>
            <input id="tags" placeholder="태그를 입력해주세요" />
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}

export default RegistrationPage;
