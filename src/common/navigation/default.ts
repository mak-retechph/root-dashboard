import { IconDashboard } from "@tabler/icons-react";
import type { MenuItemProps } from "../layout/interface";
import APP_PATHS from "../paths";

const DEFAULT_NAV: MenuItemProps[] = [
   {
      label: "Home",
      icon: {
         el: IconDashboard,
         size: 20,
      },
      path: APP_PATHS.HOME,
      active: true,
   },
];

export default DEFAULT_NAV;
