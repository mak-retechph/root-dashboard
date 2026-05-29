import type { KeycloakRoles } from "keycloak-js";

const CheckApplicationAccess = (roles: string[], realmRole: string): boolean => {
   return roles.includes(realmRole);
};

export { CheckApplicationAccess };
