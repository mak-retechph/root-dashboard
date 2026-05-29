import type { ApiUrlConf } from "./interface";

const apiConf: ApiUrlConf = {
   tenantBaseUrl: import.meta.env.VITE_TENANT_BASE_URL,
   authBaseUrl: import.meta.env.VITE_AUTH_BASE_URL,
};

export { apiConf };
