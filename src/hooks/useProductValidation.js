import { useState } from "react";

function checkName(name) {
  if (name.trim().length < 1) return "상품명을 입력해주세요";
  if (name.trim().length > 10) return "10자 이내로 입력해주세요";
  return "";
}

function checkDescription(description) {
  if (description.trim().length < 10) return "10자 이상 입력해주세요";
  if (description.trim().length > 100) return "100자 이내로 입력해주세요";
  return "";
}

function checkPrice(price) {
  if (!/^[0-9]+$/.test(price)) return "숫자로 입력해주세요";
  return "";
}

function checkTagInput(tagInput) {
  if (tagInput.trim().length > 5) return "5글자 이내로 입력해주세요";
  return "";
}

function checkValues({ name, description, price, tagInput }) {
  return {
    name: checkName(name),
    description: checkDescription(description),
    price: checkPrice(price),
    tagInput: checkTagInput(tagInput),
  };
}
function useProductValidation({ name, description, price, tagInput }) {
  const [touched, setTouched] = useState({}); // 들어갔다 나온 칸

  const values = { name, description, price, tagInput };
  const msgs = checkValues(values);

  // 모든 칸이 조건에 맞는지 확인
  const isValid = Object.values(msgs).every((msg) => msg === "");

  // 화면에 보여 줄 에러: 글자를 쳤거나 들어갔다 나온 칸만
  const errors = {};
  for (const field in msgs) {
    const isStarted = touched[field] || values[field] !== "";
    errors[field] = isStarted ? msgs[field] : "";
  }

  // 칸에서 나갈 때 부른다
  // 화면을 열자마자 모두 오류문구가 보이지 않도록 하기 위해
  const touch = (field) => setTouched((prev) => ({ ...prev, [field]: true }));

  return { errors, isValid, touch };
}

export default useProductValidation;
