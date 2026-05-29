import { createTheme } from "@mantine/core";

const mantineTheme = createTheme({
   fontFamily: "Muli, sans-serif",
   fontFamilyMonospace: "Muli, sans-serif",
   headings: { fontFamily: "Muli, sans-serif" },
   primaryColor: "gray",
   fontSizes: {
      xs: "13px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "22px",
   },
   components: {
      ActionIcon: {
         styles: {
            root: {
               padding: "3px",
            },
         },
      },
      NavLink: {
         styles: {
            root: {
               borderRadius: "6px",
               marginBottom: "2px",
               color: "gray",
            },
         },
      },
   },
});

export default mantineTheme;
