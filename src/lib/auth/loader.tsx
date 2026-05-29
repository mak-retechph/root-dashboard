import { Center, Container, Paper } from "@mantine/core";
import RTLoader from "../../common/base/loader";

const AuthLoader = () => {
   return (
      <Center style={{ width: "100vw", height: "100vh" }}>
         <Container size={420} my={40}>
            <Paper withBorder shadow="md" p="xl" mt={30} radius="md">
               <RTLoader message="validating authentication..." />
            </Paper>
         </Container>
      </Center>
   );
};

export default AuthLoader;
