import { History, Menu } from 'lucide-react-native';
import { Animated, Pressable } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
  dvh: (percentage: number) => number;
  textColor: string;
  bgColor: string;
  spin: Animated.AnimatedInterpolation<string>;
  onMenuPress: () => void;
  onHistoryPress: () => void;
};

export function NavBar({ dvh, textColor, bgColor, spin, onMenuPress, onHistoryPress }: Props) {
  return (
    <Animated.View style={[styles.navbar, { backgroundColor: bgColor, width: dvh(9) }]}>
      <Pressable onPress={onMenuPress} style={[styles.menuButton, { width: dvh(7), height: "50%" }]}>
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Menu size={dvh(5)} color={textColor} />
        </Animated.View>
      </Pressable>
      <Pressable onPress={onHistoryPress} style={[styles.menuButton, { width: dvh(7), height: "50%" }]}>
        <History size={dvh(5)} color={textColor} />
      </Pressable>
    </Animated.View>
  );
}