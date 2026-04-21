import api from "./api";

export const getProducts = async ({ limit = 10, skip = 0, q = "" } = {}) => {
  const endpoint = q ? "/products/search" : "/products";

  const response = await api.get(endpoint, {
    params: q ? { q, limit, skip } : { limit, skip },
  });

  return response.data;
};