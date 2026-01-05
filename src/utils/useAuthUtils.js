import axios from 'axios';
import { useTokens } from "../stores/tokenStore";

const refreshURL = "https://ilkinibadov.com/api/b/auth/refresh";

export const useAuthUtils = () => {
  const { accessToken, refreshToken, setAccessToken, setRefreshToken, clearTokens } = useTokens();

  const refreshAccessToken = async () => {
    if (!refreshToken) {
      clearTokens();
      return null;
    }

    try {
      const { data } = await axios.post(refreshURL, { refreshToken }, {
        headers: { "Content-Type": "application/json" },
      });

      const newAccess = data?.accessToken || data?.token || data?.access_token || null;
      const newRefresh = data?.refreshToken || data?.refresh_token || null;

      if (!newAccess) {
        clearTokens();
        return null;
      }

      setAccessToken(newAccess);
      if (newRefresh) setRefreshToken(newRefresh);

      return newAccess;
    } catch (error) {
      clearTokens();
      return null;
    }
  };

 const handleRequestWithTokenRefresh = async (requestFn, url, data = null, token) => {
  try {
    return await requestFn(url, data, token);
  } catch (error) {
    if (error && error.response && error.response.status === 401) {
      const newToken = await refreshAccessToken();
      if (!newToken) return null;
      return await requestFn(url, data, newToken);
    }
    return null;
  }
};

const axiosWithToken = (url, data, token) =>
  axios({
    method: data ? "POST" : "GET",
    url,
    headers: {
      Authorization: token ? `Bearer ${token}` : undefined,
      "Content-Type": data ? "application/json" : undefined,
    },
    data: data || undefined,
  });

const authAxios = (url, data) => {
  return handleRequestWithTokenRefresh(axiosWithToken, url, data, accessToken);
};
  return { authAxios };
};
