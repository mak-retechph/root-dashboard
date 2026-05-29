import { Center, Container, Alert, Text, Button } from "@mantine/core";
import { IconAlertTriangle, IconHomeUp } from "@tabler/icons-react";

const AccessDenied = () => {
   return (
      <Center style={{ width: "100vw", height: "100vh" }}>
         <Container size={500} my={40}>
            <Alert
               variant="light"
               color="orange"
               title="Access Denied"
               icon={<IconAlertTriangle />}
            >
               <Text size="md" c="orange">
                  You are not allowed to access this application, please contact your system
                  administrator.
               </Text>
               <Button
                  leftSection={<IconHomeUp />}
                  size="sm"
                  color="orange"
                  variant="subtle"
                  my="lg"
                  component="a"
                  href="/"
               >
                  Back to Home
               </Button>
            </Alert>
         </Container>
      </Center>
   );
};

export default AccessDenied;
