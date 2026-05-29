import { Box, Button, Card, Flex, SimpleGrid, Text } from "@mantine/core";
import classes from "./profile.module.css";
import InitialsAvatar from "./initials-avatar";
import type { UserCardImageProps } from "../interface";

const UserCardImage = ({ user, accountLink, logoutLink }: UserCardImageProps) => {
   return (
      <Card withBorder padding="xl" radius="md" className={classes.card} mb="xl">
         <Card.Section
            h={100}
            style={{
               backgroundImage:
                  "url(https://images.unsplash.com/photo-1629053800620-4584e836b3bc?fm=jpg&q=60&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
            }}
         />
         <Flex>
            <InitialsAvatar firstName={user.given_name} lastName={user?.family_name} />
            <Box component="div" ml="xs" mt="xs">
               <Text fz="lg" fw={500}>
                  {user?.given_name} {user?.family_name}
               </Text>
               <Text fz="sm" c="dimmed">
                  {user?.email}
               </Text>
            </Box>
         </Flex>

         <SimpleGrid cols={4}>
            <Button
               radius="md"
               mt="xs"
               size="sm"
               variant="default"
               component="a"
               href={
                  accountLink &&
                  accountLink({
                     redirectUri: window.location.origin + "/",
                  })
               }
            >
               Account Management
            </Button>

            <Button
               radius="md"
               mt="xs"
               size="sm"
               variant="light"
               onClick={() => {
                  const ans = window.confirm("Are you sure you want to logout?");
                  if (ans) {
                     logoutLink && logoutLink({ redirectUri: window.location.origin });
                  }
               }}
            >
               Logout
            </Button>
         </SimpleGrid>
      </Card>
   );
};

export default UserCardImage;
