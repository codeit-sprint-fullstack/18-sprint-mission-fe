import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from "./services/articleService.js";

import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from "./services/productService.js";

// 게시글 api 테스트
async function testArticle() {
  try {
    const articles = await getArticleList(1, 10, "");
    console.log("게시글 목록", articles);

    const newArticle = await createArticle(
      "테스트 제목",
      "테스트 내용",
      "https://example.com/image.jpg",
    );
    console.log("게시글 생성:", newArticle);

    if (!newArticle || newArticle.id == null) {
      throw new Error("게시글 생성 실패");
    }
    const id = newArticle.id;

    const article = await getArticle(id);
    console.log("게시글 상세:", article);

    const updatedArticle = await patchArticle(id, {
      title: "수정된 제목",
    });
    console.log("게시글 수정:", updatedArticle);

    await deleteArticle(id);
    console.log("게시글 삭제 완료");
  } catch (error) {
    console.error(error.message);
  }
}

// 상품 api 테스트

async function testProduct() {
  try {
    const products = await getProductList(1, 10, "");
    console.log("상품 목록:", products);

    const newProduct = await createProduct(
      "테스트 상품",
      "테스트 상품 설명",
      10000,
      ["테스트"],
      ["https://example.com/image.jpg"],
    );
    console.log("상품 생성:", newProduct);

    if (!newProduct || newProduct.id == null) {
      throw new Error("상품 생성 실패");
    }

    const id = newProduct.id;

    const product = await getProduct(id);
    console.log("상품 상세:", product);

    const updatedProduct = await patchProduct(id, {
      price: 15000,
    });

    console.log("상품 수정:", updatedProduct);

    await deleteProduct(id);
    console.log("상품 삭제 완료");
  } catch (error) {
    console.error(error.message);
  }
}

// 테스트 실행
await testArticle();
await testProduct();
