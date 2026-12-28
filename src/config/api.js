import { resolveApiUrl } from "./resolveApiUrl";

const API_BASE_URL = resolveApiUrl(import.meta.env.VITE_API_URL, typeof window === "undefined" ? undefined : window.location);

export default API_BASE_URL;
