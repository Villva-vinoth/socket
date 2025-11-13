import axios from "axios";

export const APICall = async (url, data = {}, method = "GET",headers = {}) => {
  try {
    const response = await axios(
        {
            url,
            method,
            data: data,
            headers,
            params: method === "GET" ? data : null,
        }
    );
        if (response.status < 200 || response.status >= 300) {
            throw new Error(response.data.message);
        }
    return response.data;
  }
  catch (error) {
    throw error;
  }
}