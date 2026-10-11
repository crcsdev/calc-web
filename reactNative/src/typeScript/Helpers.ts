// Helper to get the dvh
import { useWindowDimensions } from "react-native";
const { height } = useWindowDimensions();
const dvh = height / 100; // Same role as "dvh" in CSS: sizes relative to the screen height.