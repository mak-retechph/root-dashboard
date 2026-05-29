import { KeycloakInstance } from "keycloak-js";
import type { Tenant } from "../../common/interface/tenant";
interface AuthContextProps {
   keycloak: KeycloakInstance;
   tenant: Tenant;
}

export { AuthContextProps };
