import { Pressable, TextInput, View } from 'react-native';
import { styles } from '../styles/styles';
import { formatExpression } from '../utils/calculatorEngine';

type Props = {
  dvh: (percentage: number) => number;
  textColor: string;
  resultString: string;
  spam: string;
  copyResult: () => void;
  pasteIntoExpression: () => void;
};

export function ResultScreen({ dvh, textColor, resultString, spam, copyResult, pasteIntoExpression }: Props) {
  return (
    <View style={styles.textScreen}>
      <Pressable onLongPress={copyResult}>
        <TextInput
          style={[styles.screenText, { fontSize: dvh(7), color: textColor }]}
          value={formatExpression(resultString)}
          editable={false}
          showSoftInputOnFocus={false}
          selectTextOnFocus={false}
          caretHidden
          multiline={false}
          scrollEnabled
          pointerEvents="none"
        />
      </Pressable>
      <Pressable onLongPress={pasteIntoExpression}>
        <TextInput
          style={[styles.screenText, { fontSize: dvh(4), opacity: 0.5, color: textColor }]}
          value={spam}
          editable={false}
          showSoftInputOnFocus={false}
          selectTextOnFocus={false}
          caretHidden
          multiline={false}
          scrollEnabled
          pointerEvents="none"
        />
      </Pressable>
    </View>
  );
}