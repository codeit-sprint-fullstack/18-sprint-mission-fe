import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from "./services/ProductService.js";
import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from "./services/ArticleService.js";

const testProductAPI = async () => {
  console.log("\n===== Product API =====");

  try {
    const newProduct = await createProduct({
      name: "테스트 상품",
      description: "상품 설명입니다",
      price: 10000,
      tags: ["전자제품"],
      images: ["https://example.com/product.png"],
    });
    console.log("상품 생성:", newProduct);

    const productList = await getProductList(1, 10, "");
    console.log("상품 목록:", productList);

    const product = await getProduct(newProduct.id);
    console.log("상품 조회:", product);

    const updatedProduct = await patchProduct(newProduct.id, {
      name: "수정된 상품",
      description: "수정된 설명",
      price: 15000,
      tags: ["전자제품", "인기"],
      images: ["https://example.com/product-updated.png"],
    });
    console.log("상품 수정:", updatedProduct);

    const deletedProduct = await deleteProduct(newProduct.id);
    console.log("상품 삭제:", deletedProduct);
  } catch (error) {
    console.error("상품 API 요청 실패:", error.message);
  }
};

const testArticleAPI = async () => {
  console.log("\n===== Article API =====");

  try {
    const newArticle = await createArticle({
      title: "테스트 게시글",
      content: "게시글 내용입니다",
      image: "https://example.com/article.png",
    });
    console.log("게시글 생성:", newArticle);

    const articleList = await getArticleList(1, 10, "");
    console.log("게시글 목록:", articleList);

    const article = await getArticle(newArticle.id);
    console.log("게시글 조회:", article);

    const updatedArticle = await patchArticle(newArticle.id, {
      title: "수정된 게시글",
      content: "수정된 내용입니다",
      image: "https://example.com/article-updated.png",
    });
    console.log("게시글 수정:", updatedArticle);

    const deletedArticle = await deleteArticle(newArticle.id);
    console.log("게시글 삭제:", deletedArticle);
  } catch (error) {
    console.error("게시글 API 요청 실패:", error.message);
  }
};

const main = async () => {
  await testProductAPI();
  await testArticleAPI();
  console.log("\n===== 확인 완료 =====");
};

main();
