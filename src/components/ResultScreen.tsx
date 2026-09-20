import { useRef } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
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
  const mainScrollRef = useRef<ScrollView>(null);
  const secondaryScrollRef = useRef<ScrollView>(null);

  return (
    <View style={styles.textScreen}>
      <ScrollView
        ref={mainScrollRef}
        style={{ flex: 1, width: '100%' }}
        contentContainerStyle={styles.screenTextScrollContent}
        horizontal
        showsHorizontalScrollIndicator={false}
        onContentSizeChange={() => {
          mainScrollRef.current?.scrollToEnd({ animated: false });
        }}
      >
        <Pressable onLongPress={copyResult}>
          <Text style={[styles.screenText, { fontSize: dvh(7), color: textColor }]}>
            {formatExpression(resultString)}
          </Text>
        </Pressable>
      </ScrollView>
      <ScrollView
        ref={secondaryScrollRef}
        style={{ flex: 1, width: '100%' }}
        contentContainerStyle={styles.screenTextScrollContent}
        horizontal
        showsHorizontalScrollIndicator={false}
        onContentSizeChange={() => {
          secondaryScrollRef.current?.scrollToEnd({ animated: false });
        }}
      >
        <Pressable onLongPress={pasteIntoExpression}>
          <Text style={[styles.screenText, { fontSize: dvh(7), opacity: 0.5, color: textColor }]}>
            {spam}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}