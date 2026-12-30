import { useEffect, useState } from "react";
import { getProducts } from "../services/productServices";

export function useProducts({ page, pageSize, orderBy, keyword }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const result = await getProducts(
          { page, pageSize, orderBy, keyword },
          { signal: controller.signal },
        );

        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [page, pageSize, orderBy, keyword]);

  return { data, loading, error };
}
