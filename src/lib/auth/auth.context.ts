import { createContext } from "react";
import type { AuthContextProps } from "./interface";

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export default AuthContext;
