import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from './services/ArticleService.js';
import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from './services/ProductService.js';

const handleGetArticleList = async (params) => {
  try {
    const result = await getArticleList(params);
    return result;
  } catch (error) {
    console.error('목록 조회 실패:', error.message);
    return null;
  }
};

const handleGetArticle = async (articleId) => {
  try {
    const result = await getArticle(articleId);
    return result;
  } catch (error) {
    console.error('데이터 조회 실패:', error.message);
    return null;
  }
};

const handleCreateArticle = async (data) => {
  try {
    const result = await createArticle(data);
    return result;
  } catch (error) {
    console.error('데이터 생성 실패:', error.message);
    return null;
  }
};

const handlePatchArticle = async (articleId, data) => {
  try {
    const result = await patchArticle(articleId, data);
    return result;
  } catch (error) {
    console.error('데이터 수정 실패:', error.message);
    return null;
  }
};

const handleDeleteArticle = async (articleId) => {
  try {
    const result = await deleteArticle(articleId);
    return result;
  } catch (error) {
    console.error('데이터 삭제 실패:', error.message);
    return null;
  }
};

const handleGetProductList = async (params) => {
  try {
    const result = await getProductList(params);
    return result;
  } catch (error) {
    console.error('목록 조회 실패:', error.message);
    return null;
  }
};

const handleGetProduct = async (productId) => {
  try {
    const result = await getProduct(productId);
    return result;
  } catch (error) {
    console.error('데이터 조회 실패:', error.message);
    return null;
  }
};

const handleCreateProduct = async (data) => {
  try {
    const result = await createProduct(data);
    return result;
  } catch (error) {
    console.error('데이터 생성 실패:', error.message);
    return null;
  }
};

const handlePatchProduct = async (productId, data) => {
  try {
    const result = await patchProduct(productId, data);
    return result;
  } catch (error) {
    console.error('데이터 수정 실패:', error.message);
    return null;
  }
};

const handleDeleteProduct = async (productId) => {
  try {
    const result = await deleteProduct(productId);
    return result;
  } catch (error) {
    console.error('데이터 삭제 실패:', error.message);
    return null;
  }
};

// TODO: 테스트 후 삭제하기
const testArticleFlow = async () => {
  console.log('=== Article CRUD 테스트 시작 ===');

  // 1. 게시글 생성 (POST)
  const createdArticle = await handleCreateArticle({
    title: '스프린트 미션 3 테스트 제목',
    content: '게시글 생성 테스트 내용입니다.',
    image: 'https://example.com/test-image.png',
  });
  console.log('1. 생성 결과:', createdArticle);

  // 생성 실패 시 이후 단계(조회/수정/삭제) 중단
  if (!createdArticle?.id) {
    console.error('게시글 생성에 실패하여 이후 테스트를 중단합니다.');
    return;
  }

  const articleId = createdArticle.id;

  // 2. 게시글 목록 조회 (GET - List)
  const articleList = await handleGetArticleList({ pageSize: 5 });
  console.log('2. 목록 조회 결과:', articleList);

  // 3. 생성한 게시글 단건 조회 (GET - Detail)
  const fetchedArticle = await handleGetArticle(articleId);
  console.log('3. 단건 조회 결과:', fetchedArticle);

  // 4. 게시글 일부 수정 (PATCH)
  const patchedArticle = await handlePatchArticle(articleId, {
    title: '수정된 테스트 제목',
  });
  console.log('4. 수정 결과:', patchedArticle);

  // 5. 수정 결과 재확인 (GET - Detail)
  const verifiedArticle = await handleGetArticle(articleId);
  console.log('5. 수정 후 재조회 결과:', verifiedArticle);

  // 6. 테스트 게시글 삭제 (DELETE)
  const deletedResult = await handleDeleteArticle(articleId);
  console.log('6. 삭제 결과:', deletedResult);

  console.log('=== Article CRUD 테스트 종료 ===');
};

// TODO: 테스트 후 삭제하기
const testProductFlow = async () => {
  console.log('=== Product CRUD 테스트 시작 ===');

  // 1. 상품 생성 (POST)
  const createdProduct = await handleCreateProduct({
    name: '스프린트 미션 3 테스트 상품',
    description: '상품 생성 테스트 설명입니다.',
    price: 380000,
    tags: ['테스트', '전자제품'],
    images: ['https://example.com/test-product.png'],
  });
  console.log('1. 생성 결과:', createdProduct);

  // 생성 실패 시 이후 단계(조회/수정/삭제) 중단
  if (!createdProduct?.id) {
    console.error('상품 생성에 실패하여 이후 테스트를 중단합니다.');
    return;
  }

  const productId = createdProduct.id;

  // 2. 상품 목록 조회 (GET - List)
  const productList = await handleGetProductList({ pageSize: 5 });
  console.log('2. 목록 조회 결과:', productList);

  // 3. 생성한 상품 단건 조회 (GET - Detail)
  const fetchedProduct = await handleGetProduct(productId);
  console.log('3. 단건 조회 결과:', fetchedProduct);

  // 4. 상품 일부 수정 (PATCH)
  const patchedProduct = await handlePatchProduct(productId, {
    name: '수정된 테스트 상품',
    price: 230000,
  });
  console.log('4. 수정 결과:', patchedProduct);

  // 5. 수정 결과 재확인 (GET - Detail)
  const verifiedProduct = await handleGetProduct(productId);
  console.log('5. 수정 후 재조회 결과:', verifiedProduct);

  // 6. 테스트 상품 삭제 (DELETE)
  const deletedResult = await handleDeleteProduct(productId);
  console.log('6. 삭제 결과:', deletedResult);

  console.log('=== Product CRUD 테스트 종료 ===');
};

const runAllTests = async () => {
  await testArticleFlow();
  console.log('\n');
  await testProductFlow();
};

runAllTests();
