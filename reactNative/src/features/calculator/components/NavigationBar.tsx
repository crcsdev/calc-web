import { Text, Pressable, StyleSheet, View } from "react-native";
import { Menu, RotateCcwClock } from "lucide-react";

const NavigationBar = () => {
    <View style={styles.navigationBarContainer}>
        <View style={styles.navigationBar}>
            <Pressable style={styles.menuButton}>
                <Menu />
            </Pressable>
            <Pressable style={styles.menuButton}>
                <RotateCcwClock />
            </Pressable>
        </View>
    </View>
}

const styles = StyleSheet.create({
    navigationBarContainer: {
        flex: 1,
    }
})