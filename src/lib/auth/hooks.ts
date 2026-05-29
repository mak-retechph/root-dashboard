import { useContext, useState } from "react";
import AuthContext from "./auth.context";
import type { KeycloakRoles } from "keycloak-js";

const useAuthContext = () => {
   const context = useContext(AuthContext);
   if (context === undefined) {
      throw new Error("useAuthContext must be used within a ThemeProvider");
   }
   return context;
};

const useCheckDashboardAccess = () => {
   const [isAllowed, setIsAllowedAccess] = useState<boolean>();
   const checkAccess = ({ roles }: KeycloakRoles, realmRole: string) => {
      setIsAllowedAccess(roles.includes(realmRole));
   };
   return { isAllowed, checkAccess };
};

export { useAuthContext, useCheckDashboardAccess };
