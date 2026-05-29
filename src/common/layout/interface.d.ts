import type React from "react";

import type { KeycloakUserInfo } from "keycloak-js";
interface SideBarToggleProps {
   opened: boolean;
   toggle: () => void;
}

interface MenuItemProps {
   label: string;
   icon: {
      el: IconProps;
      size: number;
   };
   path: string;
   active?: boolean;
}

interface MenuNav {
   [key: string]: MenuItemProps[];
}

interface UserCardImageProps {
   user: KeycloakUserInfo;
   accountLink?: Function;
   logoutLink?: Function;
}

export type { SideBarToggleProps, MenuItemProps, MenuNav, UserCardImageProps };
