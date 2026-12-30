import { api } from "../api/api";

export async function getProducts(
  { page = 1, pageSize = 10, orderBy = "recent", keyword = "" },
  options,
) {
  const params = new URLSearchParams();
  params.append("page", page);
  params.append("pageSize", pageSize);
  params.append("orderBy", orderBy);

  if (keyword !== "") {
    params.append("keyword", keyword);
  }

  const url = `/products?${params.toString()}`;

  return api.get(url, options);
}
