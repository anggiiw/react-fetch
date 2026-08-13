import api from "./api";

export const getTransactions = async () => {
  const response = await api.get("/transactions");

  console.log("Response data:", response.data); // Log the response data for debugging
  return response.data;
};

export const createTransaction = async (data) => {
    try {
        const response = await api.post("/transactions", data);
        return response.data;
    } catch (error) {
        console.log("STATUS:", error.response?.status);
        console.log("DATA:", error.response?.data);
        console.log("ERROR:", error);
        throw error;
    }
};

export const updateTransaction = async (id, transaction) => {
  const response = await api.put(
    `/transactions/${id}`,
    transaction
  );
  return response.data;
};

export const deleteTransaction = async (id) => {
  const response = await api.delete(
    `/transactions/${id}`
  );
  return response.data;
};