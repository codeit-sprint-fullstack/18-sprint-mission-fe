export const validateProduct = (product) => {
  let isValid = true;

  if (product === null || product === undefined) {
    return false;
  }

  // 이름 검사 (빈 값인지)
  if (typeof product.name !== "string" || product.name.trim() === "") {
    isValid = false;
  }

  // 설명 검사
  if (
    typeof product.description !== "string" ||
    product.description.trim() === ""
  ) {
    isValid = false;
  }

  // 가격 검사
  if (!Number.isFinite(product.price) || product.price < 0) {
    isValid = false;
  }

  // 태그 검사 (배열여부 포함)
  if (!Array.isArray(product.tags)) {
    isValid = false;
  }

  // 이미지 검사 (배열여부 포함)
  if (!Array.isArray(product.images)) {
    isValid = false;
  }

  return isValid;
};
