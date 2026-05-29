import { Text } from "@mantine/core";
import type { RTLoaderProps } from "../interface/base";
const RTLoader = ({ message = "loading..." }: RTLoaderProps) => {
   return (
      <div className="rt-loader-wrap">
         <div className="rt-loader" /> <Text size="xs">{message}</Text>
      </div>
   );
};

export default RTLoader;
