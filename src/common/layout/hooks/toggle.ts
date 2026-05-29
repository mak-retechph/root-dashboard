import { useDisclosure } from "@mantine/hooks";
import type { SideBarToggleProps } from "../interface";

const useSidebarToggle = (): SideBarToggleProps => {
   const [opened, { toggle }] = useDisclosure();
   return { opened, toggle };
};

export { useSidebarToggle };
