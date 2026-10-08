import { Text, Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Menu, RotateCcwClock } from "lucide-react-native";
import React, { useState } from 'react';

interface NavigationBarProps {
    style?: StyleProp<ViewStyle>;
}

export const NavigationBar = ({ style }: NavigationBarProps) => {
    return (
        <View style={[styles.navigationBarContainer, style]}>
            <View style={styles.navigationBar}>
                <Pressable style={styles.menuButton}>
                    <Menu size={100} />
                </Pressable>
                <Pressable style={styles.menuButton}>
                    <RotateCcwClock size={100} />
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    navigationBarContainer: {
        width: "100%",
        flex: 1,
    },
    navigationBar: {
        width: "100%",
        flex: 1,
    },
    menuButton: {
        width: "100%",
        height: "50%",
    },
})