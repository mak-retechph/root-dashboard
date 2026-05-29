import { Card, Group, Text, SimpleGrid, Image, Stack, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import type { KeycloakUserInfo } from "keycloak-js";

import applicationStyle from "./assets/application.module.css";

// import icons
import HRISIcon from "../../assets/img/human-resource.png";
import PayrollIcon from "../../assets/img/salary.png";
import TKSIcon from "../../assets/img/biometric-attendance.png";
import PortalIcon from "../../assets/img/browser.png";
import { useAuthContext } from "../../lib/auth/hooks";
import { CheckApplicationAccess } from "../../lib/auth/helpers";
import UserCardImage from "./profile";
import RTLoader from "../base/loader";

const ApplicationShellLayout = () => {
   const { keycloak } = useAuthContext();
   const [userProfile, setUserProfile] = useState<KeycloakUserInfo>();

   useEffect(() => {
      async function getUserInfo() {
         const userInfo = await keycloak.loadUserInfo();

         // console.log(await keycloak.logout({ redirectUri: "http://coke.saas/logout" }));
         setUserProfile(userInfo);
      }
      getUserInfo();
   }, []);
   const applicationList = [
      {
         title: "Employee Portal",
         icon: PortalIcon,
         color: "green",
         link: "/portal/",
         roleAccessKey: "employee-portal-access",
      },
      {
         title: "Human Resource",
         icon: HRISIcon,
         color: "violet",
         link: "/hris/",
         roleAccessKey: "hris-dashboard-access",
      },
      {
         title: "TimeKeeping Application",
         icon: TKSIcon,
         color: "blue",
         link: "/tks/",
         roleAccessKey: "timekeeping-dashboard-access",
      },
      {
         title: "Payroll System",
         icon: PayrollIcon,
         color: "indigo",
         link: "/payroll/",
         roleAccessKey: "payroll-dashboard-access",
      },
   ];

   const icons = applicationList.map((item, i: number) => {
      const canAccess = CheckApplicationAccess(
         keycloak.realmAccess?.roles || [],
         item.roleAccessKey,
      );
      return (
         <Card
            key={i}
            component={canAccess ? "a" : "div"}
            className={canAccess ? applicationStyle.appCard : applicationStyle.appCardDisabled}
            href={item.link}
            padding="lg"
            withBorder
            bg={canAccess ? "" : "gray.0"}
            opacity={canAccess ? 1 : 0.6}
            radius="lg"
         >
            <Stack align="center">
               <Image src={item.icon} height={80} w="auto" fit="contain" mt="lg" />
               <Text c="gray.7" fw={500}>
                  {item.title}
               </Text>
            </Stack>
         </Card>
      );
   });

   if (!userProfile) {
      return <RTLoader />;
   }

   return (
      <>
         <Card
            radius="md"
            w="1024px"
            mx="auto"
            mt="xl"
            className={applicationStyle.applicationCard}
         >
            <UserCardImage
               user={userProfile}
               accountLink={keycloak.createAccountUrl}
               logoutLink={keycloak.logout}
            />
            <Group justify="space-between">
               <Title order={4}>Applications</Title>
            </Group>
            <SimpleGrid cols={4} mt="md">
               {icons}
            </SimpleGrid>
         </Card>
      </>
   );
};

export default ApplicationShellLayout;
