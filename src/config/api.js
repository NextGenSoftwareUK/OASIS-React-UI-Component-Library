const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.VITE_OASIS_API_URL && new URL('/api', import.meta.env.VITE_OASIS_API_URL).href) || "https://api.oasisweb4.one/api"; //"https://oasisapionode-hseudrexdvbhenhv.canadacentral-01.azurewebsites.net/api";

export default API_BASE_URL;

