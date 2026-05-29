import type { InitialsAvatarProps } from "./interface";
import { Avatar } from "@mantine/core";
import classes from "./profile.module.css";

const InitialsAvatar = ({ firstName, lastName, size = 100 }: InitialsAvatarProps) => {
   const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
   return (
      <Avatar
         radius="50%"
         size={size}
         color="blue"
         variant="filled"
         mt={-30}
         className={classes.avatar}
         alt={`${firstName} ${lastName}`}
      >
         {initials}
      </Avatar>
   );
};

export default InitialsAvatar;
