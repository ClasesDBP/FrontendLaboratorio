import axios from "axios";

const API_URL = "http://localhost:8080/api/platos";

export const obtenerMenu = async () => {

  const response = await axios.get(
    `${API_URL}/menu`
  );

  return response.data;
};