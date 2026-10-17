import { Dimensions, useWindowDimensions } from "react-native";

// Same role as "dvh" in CSS: sizes relative to the screen height.
export const getDvh = () => Dimensions.get("window").height / 100;
export const useDvh = () => useWindowDimensions().height / 100;