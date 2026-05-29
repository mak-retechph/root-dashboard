import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import "@mantine/core/styles.css";
import { AuthProvider } from "./lib/auth/auth.provider.tsx";
import { MantineProvider } from "@mantine/core";
import mantineTheme from "./common/theme.ts";
createRoot(document.getElementById("root")!).render(
   <MantineProvider theme={mantineTheme}>
      <AuthProvider>
         <StrictMode>
            <App />
         </StrictMode>
      </AuthProvider>
      ,
   </MantineProvider>,
);
