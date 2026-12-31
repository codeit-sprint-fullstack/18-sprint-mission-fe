import { useState } from "react";
import { useNavigate } from "react-router";

import { BASE_URL } from "@/hooks/useProducts";
import useProductValidation from "@/hooks/useProductValidation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./RegistrationPage.css";

function RegistrationPage() {
  const navigate = useNavigate();

  const [name, setName] = useState(""); // 상품명
  const [description, setDescription] = useState(""); // 상품 소개
  const [price, setPrice] = useState(""); // 판매가격
  const [tagInput, setTagInput] = useState(""); // 태그입력
  const [tags, setTags] = useState([]); // 칩으로 쌓인 태그 목록

  const [isPriceFocused, setIsPriceFocused] = useState(false); // 판매가격 칸에 커서가 있는지
  const [isSubmitting, setIsSubmitting] = useState(false); // 서버로 보내는 중인지

  const { errors, isValid, touch } = useProductValidation({
    name,
    description,
    price,
    tagInput,
  });

  // 네 칸이 모두 채워졌는지
  const isFilled =
    name.trim() !== "" &&
    description.trim() !== "" &&
    price !== "" &&
    tags.length > 0;

  // 태그 칸에서 Enter를 누르면 칩으로 쌓기
  const onTagKeyDown = (e) => {
    if (e.key !== "Enter") return; // 1. Enter 일때만 동작하기
    e.preventDefault(); // Enter로 폼이 제출되는 것 막기
    if (e.nativeEvent.isComposing) return; // 한글을 조합하는 중이면 건너뛰기
    if (errors.tagInput !== "") return; // 5글자가 넘으면 쌓지 않기

    const tag = tagInput.trim();
    if (tag === "" || tags.includes(tag)) return; // 빈 값, 이미 있는 태그는 넣지 않기
    setTags([...tags, tag]); // 기존 목록 뒤에 새 태그 붙이기
    setTagInput("");
  };

  const removeTag = (target) => {
    setTags(tags.filter((tag) => tag !== target)); // 지울 태그만 빼고 남기기
  };

  const onSubmit = async (e) => {
    e.preventDefault(); // 새로고침 막기
    setIsSubmitting(true);

    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, price, tags }),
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
              disabled={!isFilled || !isValid || isSubmitting}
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
              className={errors.name ? "invalid" : ""}
              onBlur={() => touch("name")}
            />
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="description">상품 소개</label>
            <textarea
              id="description"
              placeholder="상품 소개를 입력해주세요"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={errors.description ? "invalid" : ""}
              onBlur={() => touch("description")}
            />
            {errors.description && (
              <p className="error-message">{errors.description}</p>
            )}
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
              onBlur={() => {
                setIsPriceFocused(false);
                touch("price");
              }}
              onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
              className={errors.price ? "invalid" : ""}
            />
            {errors.price && <p className="error-message">{errors.price}</p>}
          </div>

          <div className="field">
            <label htmlFor="tags">태그</label>
            <input
              id="tags"
              placeholder="태그를 입력해주세요"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={onTagKeyDown}
              className={errors.tagInput ? "invalid" : ""}
            />
            {errors.tagInput && (
              <p className="error-message">{errors.tagInput}</p>
            )}
            {tags.length > 0 && (
              <ul className="tag-list">
                {tags.map((tag) => (
                  <li key={tag} className="tag-chip">
                    #{tag}
                    <button
                      type="button" // form 제출방지
                      aria-label={`${tag} 태그 삭제`}
                      onClick={() => removeTag(tag)}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}

export default RegistrationPage;
