import type { Tenant } from "../../common/interface/tenant";
import { apiConf } from "../../config/api.conf";
import type { AuthContextProps } from "../auth/interface";
import HttpService from "../http-service";

class TenantApiService extends HttpService {
   constructor(authContext?: AuthContextProps) {
      super(apiConf.tenantBaseUrl, authContext?.keycloak?.token, authContext?.tenant);
   }
   async whoAmI(): Promise<Tenant> {
      const response = await this.Get<Tenant>("tenants/who-am-i");
      return response.data;
   }
}
export default TenantApiService;
