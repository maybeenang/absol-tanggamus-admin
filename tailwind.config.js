import colors from "tailwindcss/colors";
import withMT from "@material-tailwind/react/utils/withMT";

export default withMT({
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.js",
  ],
  theme: {
    extend: { colors: { slate: colors.slate, indigo: colors.indigo, orange: { 50: "#f5f7fa", 100: "#e8edf4", 200: "#d8e0ec", 300: "#445570", 400: "#354965", 500: "#293d5b", 600: "#213450", 700: "#1c2d47" } } },
  },
  plugins: [],
});
