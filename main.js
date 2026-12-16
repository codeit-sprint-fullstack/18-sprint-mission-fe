import * as articleService from "./services/ArticleService.js";
import * as productService from "./services/ProductService.js";

/**
 *  게시글 리스트 조회
 */
const getArticleList = async (params) => {
  try {
    const { list: articles } = await articleService.getArticleList(params);

    console.log("✅ 게시글 리스트 조회::", articles);
    return articles;
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 게시글 조회
 */
const getArticle = async (id) => {
  try {
    const article = await articleService.getArticle(id);

    console.log("✅ 게시글 조회::", article);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 게시글 생성
 */
const createArticle = async (newArticle) => {
  try {
    const created = await articleService.createArticle(newArticle);

    console.log("✅ 새로 생성된 게시글::", created);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 게시글 수정
 */
const patchArticle = async (updatedArticle) => {
  try {
    const updated = await articleService.patchArticle(updatedArticle);

    console.log("✅ 수정된 게시글::", updated);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 게시글 삭제
 */
const deleteArticle = async (id) => {
  try {
    const deleted = await articleService.deleteArticle(id);

    console.log("✅ 삭제된 게시글::", deleted);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 상품 리스트 조회
 */
const getProductList = async (params) => {
  try {
    const { list: products } = await productService.getProductList(params);

    console.log("✅ 상품 리스트 조회::", products);
    return products;
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 상품 1개 조회
 */
const getProduct = async (id) => {
  try {
    const product = await productService.getProduct(id);

    console.log("✅ 상품 조회::", product);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 상품 생성
 */
const createProduct = async (newProduct) => {
  try {
    const created = await productService.createProduct(newProduct);

    console.log("✅ 상품 생성::", created);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 상품 수정
 */
const patchProduct = async (updatedProduct) => {
  try {
    const updated = await productService.patchProduct(updatedProduct);

    console.log("✅ 수정된 상품::", updated);
  } catch (err) {
    console.error(err.message);
  }
};

/**
 * 상품 삭제
 */
const deleteProduct = async (id) => {
  try {
    const deleted = await productService.deleteProduct(id);

    console.log("✅ 삭제된 상품::", deleted);
  } catch (err) {
    console.error(err.message);
  }
};

// =============================================================================================================================================

/**
 *
 * 테스트 코드
 *
 */

// 게시글 리스트 조회 테스트
const params = {
  page: 1,
  pageSize: 5,
};

const articles = await getArticleList(params);

// 게시글 1개 조회 테스트
await getArticle(articles[0].id);

// 게시글 생성 테스트
const newArticle = {
  title: "테스트 제목",
  content: "테스트 내용입니다.",
  image:
    "https://static.vecteezy.com/system/resources/thumbnails/054/876/032/small/mirror-image-snow-capped-mountain-peaks-reflected-in-pristine-lake-free-photo.jpg",
};
createArticle(newArticle);

// 게시글 수정 테스트
const updatedArticle = {
  id: 7491,
  title: "테스트 제목 (수정)",
  content: "테스트 내용입니다. (수정)",
  image:
    "https://static.vecteezy.com/system/resources/thumbnails/054/876/032/small/mirror-image-snow-capped-mountain-peaks-reflected-in-pristine-lake-free-photo.jpg",
};
patchArticle(updatedArticle);

// 게시글 삭제 테스트
deleteArticle(articles[0].id);

// =============================================================================================================================================

// 상품 리스트 조회 테스트
const products = await getProductList(params);

// 상품 1개 조회 테스트
await getProduct(products[0].id);

// 상품 생성 테스트
const newProduct = {
  name: "테스트 신상품",
  description: "테스트로 생성해본 신상품 설명입니다.",
  price: 1000,
  tags: ["신상품"],
  images: [
    "https://static.vecteezy.com/system/resources/thumbnails/054/876/032/small/mirror-image-snow-capped-mountain-peaks-reflected-in-pristine-lake-free-photo.jpg",
  ],
};
createProduct(newProduct);

// 상품 수정 테스트
const updatedProduct = {
  id: products[1].id,
  name: "테스트 신상품 (수정)",
  description: "테스트로 생성해본 신상품 설명입니다. (수정)",
  price: 1000,
  tags: [],
  images: [
    "https://static.vecteezy.com/system/resources/thumbnails/054/876/032/small/mirror-image-snow-capped-mountain-peaks-reflected-in-pristine-lake-free-photo.jpg",
  ],
};
patchProduct(updatedProduct);

// 상품 삭제
deleteProduct(products[0].id);
