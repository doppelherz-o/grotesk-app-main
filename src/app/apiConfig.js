const DEFAULT_ORIGIN = "http://localhost:8000";

const configured = process.env.NEXT_PUBLIC_API_URL || DEFAULT_ORIGIN;

export const API_ORIGIN = configured.replace(/\/+$/, "").replace(/\/api$/, "");
export const API = `${API_ORIGIN}/api`;

export default API;
