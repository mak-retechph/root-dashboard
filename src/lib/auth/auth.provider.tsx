import React, { useEffect, useState } from "react";
import AuthContext from "./auth.context";
import AuthLoader from "./loader";
import type { Tenant } from "../../common/interface/tenant";
import AuthError from "./error";
import type { KeycloakInstance } from "keycloak-js";
import TenantApiService from "../services/tenant.service";
import { createKeycloak } from "../keycloak";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
   const [keycloak, setKeycloak] = useState<KeycloakInstance | null>(null);
   const [tenant, setTenant] = useState<Tenant | null>();
   const [authError, setAuthError] = useState<unknown>();
   // const { isAllowed, checkAccess } = useCheckDashboardAccess();

   useEffect(() => {
      async function initAuth() {
         try {
            const tenantApiService = new TenantApiService();
            const tenantConfig = await tenantApiService.whoAmI();
            setTenant(tenantConfig);

            const kc = createKeycloak(tenantConfig);

            kc.onAuthSuccess = () => {
               localStorage.setItem("kc_token", kc.token || "");
               localStorage.setItem("kc_refreshToken", kc.refreshToken || "");
               // if (kc.realmAccess) {
               //    checkAccess(kc.realmAccess, appConf.realmRoleDashboardAccess);
               // }
            };
            const authenticated = await kc.init({
               onLoad: "check-sso",
               pkceMethod: "S256",
               checkLoginIframe: false,
               redirectUri: `${tenantConfig.redirectUri}hris`,
               token: localStorage.getItem("kc_token") || "",
               refreshToken: localStorage.getItem("kc_refreshToken") || "",
            });

            if (!authenticated) {
               kc.login();
            }

            setKeycloak(kc);
         } catch (err) {
            console.error("Auth initialization failed", err);
            setAuthError(err);
         }
      }
      initAuth();
   }, []);
   if (authError) {
      return <AuthError err={authError} />;
   }
   if (!keycloak || !tenant) {
      return <AuthLoader />;
   }
   // if (!isAllowed) {
   //    return <AccessDenied />;
   // }

   setInterval(async () => {
      try {
         const newTokens = await keycloak.updateToken(60);
         if (newTokens) {
            localStorage.setItem("kc_token", keycloak.token || "");
            localStorage.setItem("kc_refreshToken", keycloak.refreshToken || "");
         }
      } catch (err) {
         console.log("Error refreshing token:", err);
         setAuthError(err);
      }
   }, 60000 * 4); //4mins refresh token; 5 mins configured in keycloak

   return <AuthContext.Provider value={{ keycloak, tenant }}>{children}</AuthContext.Provider>;
};
