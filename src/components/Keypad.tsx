import { Delete, Trash } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
  dvh: (percentage: number) => number;
  textColor: string;
  onButtonPress: (button: string) => void;
  onDecimalPoint: () => void;
  onClear: () => void;
  onBackspace: () => void;
};

const ROWS = [
  ['(', ')', '/', '*'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
];

const SYMBOL_DISPLAY: Record<string, string> = { '/': '÷', '*': '×' };

export function Keypad({ dvh, textColor, onButtonPress, onDecimalPoint, onClear, onBackspace }: Props) {
  return (
    <>
      {ROWS.flat().map((btn) => (
        <Pressable key={btn} style={styles.containerButtons} onPress={() => onButtonPress(btn)}>
          <Text style={{ fontSize: dvh(5), color: textColor }}>{SYMBOL_DISPLAY[btn] ?? btn}</Text>
        </Pressable>
      ))}
      <Pressable style={styles.containerButtons} onPress={() => onButtonPress('0')}>
        <Text style={{ fontSize: dvh(5), color: textColor }}>0</Text>
      </Pressable>
      <Pressable style={styles.containerButtons} onPress={onDecimalPoint}>
        <Text style={{ fontSize: dvh(5), color: textColor }}>.</Text>
      </Pressable>
      <Pressable style={styles.containerButtons} onPress={onClear}>
        <Trash color={textColor} />
      </Pressable>
      <Pressable style={styles.containerButtons} onPress={onBackspace}>
        <Delete color={textColor} />
      </Pressable>
    </>
  );
}