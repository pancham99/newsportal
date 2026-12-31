const LIVE_API_URL = "https://bakendtopbrefing.vercel.app";
const LOCAL_API_PORT = 5001;

const isPrivateHost = (hostname) =>
  /^192\.168\.\d+\.\d+$/.test(hostname) ||
  /^10\.\d+\.\d+\.\d+$/.test(hostname) ||
  /^172\.(1[6-9]|2[0-9]|3[0-1])\.\d+\.\d+$/.test(hostname);

/**
 * Backend base URL.
 * 1. NEXT_PUBLIC_API_URL when set (any environment).
 * 2. In a browser on localhost / a LAN IP: the local backend on port 5001.
 * 3. Otherwise (production browsers and all server rendering): the live API.
 */
export const getBaseApiUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;

  if (typeof window !== "undefined" && window.location?.hostname) {
    const { hostname, protocol } = window.location;
    if (["localhost", "127.0.0.1", "[::1]"].includes(hostname)) {
      return `http://localhost:${LOCAL_API_PORT}`;
    }
    if (isPrivateHost(hostname)) return `${protocol}//${hostname}:${LOCAL_API_PORT}`;
  }

  return LIVE_API_URL;
};

export const base_api_url = getBaseApiUrl();
