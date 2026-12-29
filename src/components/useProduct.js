import { useState, useEffect } from "react";

const PRODUCTS_URL = "https://panda-market-api.vercel.app/products";

function useProduct({ page, pageSize, orderBy, keyword = "" }) {
  const [list, setList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    let ignore = false;
    async function fetchProduct() {
      try {
        const query = new URLSearchParams({
          page,
          pageSize,
          orderBy,
          keyword,
        });
        const res = await fetch(`${PRODUCTS_URL}?${query}`);
        if (!res.ok) throw new Error(`에러 발생! 원인:${res.status}`);
        const data = await res.json();

        if (!ignore) {
          setList(data.list);
          setTotalCount(Math.ceil(data.totalCount)); // pagination
        }
      } catch (err) {
        console.error(err.message);
      }
    }
    fetchProduct();
    return () => {
      ignore = true;
    };
  }, [page, pageSize, orderBy, keyword]);
  return { list, totalCount };
}
export default useProduct;
