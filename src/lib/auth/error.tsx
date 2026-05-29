import { Center, Container, Alert, Collapse, Button, Code, Divider } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconAlertTriangle } from "@tabler/icons-react";

const AuthError = ({ err }: { err: unknown }) => {
   const [opened, { toggle }] = useDisclosure(false);
   return (
      <Center style={{ width: "100vw", height: "100vh" }}>
         <Container size={500} my={40}>
            <Alert
               variant="light"
               color="red"
               title="An Error Occured"
               icon={<IconAlertTriangle />}
            >
               There is an error while establisting a communication with the authentication
               provider.
               <Divider variant="dashed" color="red.2" my="md" />
               <Button p="0" size="xs" variant="subtle" c="red" onClick={toggle}>
                  View Error Details
               </Button>
               <Collapse expanded={opened}>
                  <Code block my="md" p="md">
                     {err?.toString()}
                  </Code>
               </Collapse>
            </Alert>
         </Container>
      </Center>
   );
};

export default AuthError;
