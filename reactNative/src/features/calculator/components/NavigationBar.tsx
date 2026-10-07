import { Text, Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Menu, RotateCcwClock } from "lucide-react-native";

interface NavigationBarProps {
    style?: StyleProp<ViewStyle>;
}

export const NavigationBar = ({ style }: NavigationBarProps) => {
    return (
        <View style={[styles.navigationBarContainer, style]}>
            <View style={styles.navigationBar}>
                <Pressable style={styles.menuButton}>
                    <Menu />
                </Pressable>
                <Pressable style={styles.menuButton}>
                    <RotateCcwClock />
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    navigationBarContainer: {
        flex: 1,
    }
})