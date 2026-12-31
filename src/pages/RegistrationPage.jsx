import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./RegistrationPage.css";

function RegistrationPage() {
  const [name, setName] = useState(""); // 상품명
  const [description, setDescription] = useState(""); // 상품 소개
  const [price, setPrice] = useState(""); // 판매가격
  const [tagInput, setTagInput] = useState(""); // 태그입력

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
            <input
              id="name"
              placeholder="상품명을 입력해주세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="description">상품 소개</label>
            <textarea
              id="description"
              placeholder="상품 소개를 입력해주세요"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="price">판매가격</label>
            <input
              id="price"
              placeholder="판매 가격을 입력해주세요"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tags">태그</label>
            <input
              id="tags"
              placeholder="태그를 입력해주세요"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
            />
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}

export default RegistrationPage;
