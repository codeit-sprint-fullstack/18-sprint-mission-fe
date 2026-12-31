import { useState } from "react";
import { useNavigate } from "react-router";

import { BASE_URL } from "@/hooks/useProducts";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./RegistrationPage.css";

function RegistrationPage() {
  const navigate = useNavigate();

  const [name, setName] = useState(""); // 상품명
  const [description, setDescription] = useState(""); // 상품 소개
  const [price, setPrice] = useState(""); // 판매가격
  const [tagInput, setTagInput] = useState(""); // 태그입력

  const [isPriceFocused, setIsPriceFocused] = useState(false); // 판매가격 칸에 커서가 있는지
  const [isSubmitting, setIsSubmitting] = useState(false); // 서버로 보내는 중인지

  // 네 칸이 모두 채워졌는지
  const isFilled =
    name.trim() !== "" &&
    description.trim() !== "" &&
    price !== "" &&
    tagInput.trim() !== "";

  const onSubmit = async (e) => {
    e.preventDefault(); // 새로고침 막기
    setIsSubmitting(true);

    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price,
          tags: tagInput === "" ? [] : [tagInput],
        }),
      });

      /**
       * res.status(201).json(product)
       * res.status 200~299 => res.ok = true, 그 밖의 상태코드(res.status) 는 res.ok = false로 브라우저가 정한다.
       */
      if (!res.ok) throw new Error(`상품등록실패 ${res.status}`);
      const product = await res.json(); // 등록한 상품

      /**
       * Link컴포넌트: 사용자가 누르면 화면전환
       * navigate(path): 코드가 이동시킨다.
       */
      navigate(`/items/${product.id}`);
    } catch (err) {
      console.error(err);
      alert("상품을 등록하지 못했어요. 입력한 내용을 확인해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <Header />
      <main>
        <form className="registration" onSubmit={onSubmit}>
          <div className="registration-head">
            <h1>상품 등록하기</h1>
            <button
              className="btn btn-submit"
              disabled={!isFilled || isSubmitting}
            >
              등록
            </button>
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
              value={
                isPriceFocused || price === ""
                  ? price
                  : Number(price).toLocaleString("ko-KR")
              }
              onFocus={() => setIsPriceFocused(true)}
              onBlur={() => setIsPriceFocused(false)}
              onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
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
