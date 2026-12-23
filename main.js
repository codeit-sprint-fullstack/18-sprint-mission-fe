import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from "./services/ArticleService.js";

import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from "./services/ProductService.js";

// getArticleList({ page: 1, pageSize: 5 }).then((data) => {
//   console.log('게시글 목록:', data);
// });

// getArticle(7537).then((data) => {
//   console.log('게시글 상세:', data);
// });

// createArticle({
//   title: '효정 테스트 제목',
//   content: '효정 테스트 내용입니다.',
//   image: 'https://example.com/sample.png',
// }).then((data) => {
//   console.log('생성된 게시글:', data);
// });

// patchArticle(7541, {
//   title: '효정 수정된 제목',
// }).then((data) => {
//   console.log('수정된 게시글:', data);
// });

// deleteArticle(7541).then((data) => {
//   console.log("삭제 결과:", data);
// });

// getProductList({ page: 1, pageSize: 5 }).then((data) => {
//   console.log("상품 목록:", data);
// });

// getProduct(4765).then((data) => {
//   console.log("상품 상세:", data);
// });

// createProduct({
//   name: "효정 테스트 상품",
//   description: "효정 테스트 상품 설명입니다.",
//   price: 15000,
//   tags: ["테스트", "신상품"],
//   images: ["https://example.com/sample.png"],
// }).then((data) => {
//   console.log("생성된 상품:", data);
// });

// patchProduct(4769, {
//   name: "효정 수정된 상품",
//   price: 20000,
// }).then((data) => {
//   console.log("수정된 상품:", data);
// });

// deleteProduct(4769).then((data) => {
//   console.log("삭제 결과:", data);
// });
