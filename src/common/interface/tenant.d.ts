interface Tenant {
   id: number;
   subdomain: string;
   clientId: string;
   name: string;
   realm: string;
   redirectUri: string;
   clientApi: string;
}

export { Tenant };
