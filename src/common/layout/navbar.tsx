import { ScrollArea, NavLink, Text } from "@mantine/core";
import NAVIGATION from "../navigation/index";
import type { MenuItemProps } from "./interface";
import { Fragment } from "react/jsx-runtime";
const LayoutNavBar = () => {
   return (
      <nav>
         <ScrollArea h="calc(100vh - 70px - 40px)">
            {Object.keys(NAVIGATION).map((menuLabel, i: number) => {
               const menuItems = NAVIGATION[menuLabel];

               const menu = menuItems.map(({ label, path, icon, active }: MenuItemProps) => {
                  const IconElement = icon.el;
                  return (
                     <NavLink
                        key={`${i}-${label}`}
                        href={path}
                        label={label}
                        active={active === true}
                        leftSection={<IconElement size={20} />}
                     />
                  );
               });
               if (menuLabel === "default") {
                  return menu;
               }
               return (
                  <Fragment key={`${i}-${menuLabel}`}>
                     <Text size="xs" fw={500} c="dimmed">
                        {menuLabel}
                     </Text>
                     {menu}
                  </Fragment>
               );
            })}
         </ScrollArea>
      </nav>
   );
};

export default LayoutNavBar;
