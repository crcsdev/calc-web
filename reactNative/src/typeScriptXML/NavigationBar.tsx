import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Menu, RotateCcwClock } from "lucide-react-native";

interface NavigationBarProps {
    style?: StyleProp<ViewStyle>;
}

export const NavigationBar = ({ style }: NavigationBarProps) => {
    return (
        <View style={[styles.navigationBarContainer, style]}>
            <View style={styles.navigationBar}>
                <Pressable style={styles.menuButton}>
                    <Menu size={50} />
                </Pressable>
                <Pressable style={styles.menuButton}>
                    <RotateCcwClock size={50} />
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    navigationBarContainer: {
        width: 90,
        padding: 10,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navigationBar: {
        flex: 1,
        width: 70,
        flexDirection: "column",
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 100,
        backgroundColor: '#CCCCCC',
    },
    menuButton: {
        width: "100%",
        height: "50%",
        alignItems: 'center',
        justifyContent: 'center',
    },
})