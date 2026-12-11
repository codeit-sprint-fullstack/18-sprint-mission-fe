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

/* articleService 함수 await 확인 */

/* ProductService 함수 .then() 확인 */
let productId;
createProduct({
  name: "테스트 상품",
  description: "main.js 동작 확인중",
  price: 15000,
  tags: ["테스트"],
  images: ["https://example.com/a.png"],
})
  .then((created) => {
    console.log("Product 등록:", created);
    productId = created.id;
    return getProduct(productId);
  })
  .then((one) => {
    console.log("Product 단건:", one);
    return patchProduct(productId, { price: 20000 });
  })
  .then((patched) => {
    console.log("Product 수정:", patched);
    return deleteProduct(productId);
  })
  .then((result) => {
    console.log("Product 삭제:", result);
    return getProductList({ page: 1, pageSize: 3 });
  });
