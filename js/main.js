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

/* articleService 함수 await 확인 테스트 */

async function runArticleTest() {
  try {
    const created = await createArticle({
      title: "main.js 테스트 글",
      content: "동작 확인용 글입니다",
      image: "https://example.com/a.png",
    });

    console.log("Article 등록:", created);

    const one = await getArticle(created.id);
    console.log("Article 단건:", one);

    const patched = await patchArticle(created.id, { title: "수정된 제목" });
    console.log("Article 수정:", patched);

    const result = await deleteArticle(created.id);
    console.log("Article 삭제:", result);

    const list = await getArticleList({ page: 1, pageSize: 3 });
    console.log("Article 목록:", list);
  } catch (error) {
    console.error("Article 테스트 중 오류:", error.message);
  }
}

runArticleTest();

/* ProductService 함수 .then() 확인 테스트 */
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
  })
  .then((list) => {
    console.log("Product 목록:", list);
  })
  .catch((error) => {
    console.error("Product 테스트 중 오류:", error.message);
  });
