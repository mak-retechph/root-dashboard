import { Group, Burger, Box, Menu, ActionIcon } from "@mantine/core";
import type { SideBarToggleProps } from "./interface";
import { IconSettings, IconBell, IconUserCircle } from "@tabler/icons-react";
import ApplicationSwitcher from "./application-switcher";

const LayoutHeader = ({ opened, toggle }: SideBarToggleProps) => {
   return (
      <Group h="100%" p="md" justify="space-between">
         <Box>
            <ApplicationSwitcher />
         </Box>

         <Group align="center" justify="space-between" gap="md">
            <Menu shadow="md" width={200}>
               <Menu.Target>
                  <ActionIcon variant="subtle" color="dark">
                     <IconBell />
                  </ActionIcon>
               </Menu.Target>
               <Menu.Dropdown>
                  <Menu.Label>Notifications</Menu.Label>
                  <Menu.Item>Notif 1</Menu.Item>
                  <Menu.Item>Notif 2</Menu.Item>
               </Menu.Dropdown>
            </Menu>
            <Menu shadow="md" width={200}>
               <Menu.Target>
                  <ActionIcon variant="subtle" color="dark">
                     <IconSettings />
                  </ActionIcon>
               </Menu.Target>
               <Menu.Dropdown>
                  <Menu.Label>Settings</Menu.Label>
                  <Menu.Item>System Settings</Menu.Item>
               </Menu.Dropdown>
            </Menu>
            <Menu shadow="md" width={200}>
               <Menu.Target>
                  <ActionIcon variant="subtle" color="dark">
                     <IconUserCircle />
                  </ActionIcon>
               </Menu.Target>
               <Menu.Dropdown>
                  <Menu.Label>Profile</Menu.Label>
                  <Menu.Item>My Account</Menu.Item>
                  <Menu.Divider />
                  <Menu.Item>Log out</Menu.Item>
               </Menu.Dropdown>
            </Menu>
            <Burger size="sm" opened={opened} onClick={toggle} />
         </Group>
      </Group>
   );
};

export default LayoutHeader;
