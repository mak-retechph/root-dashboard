import Keycloak from "keycloak-js";
import { apiConf } from "../config/api.conf";
import type { Tenant } from "../common/interface/tenant";

const createKeycloak = (tenant: Tenant): Keycloak => {
   return new Keycloak({
      url: apiConf.authBaseUrl,
      realm: tenant.realm,
      clientId: "hris-web", //make this configurable
   });
};

export { createKeycloak };
