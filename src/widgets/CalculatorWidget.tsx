import { FlexWidget, TextWidget } from 'react-native-android-widget';
import { formatExpression } from '../utils/calculatorEngine';

type Props = {
  resultString: string;
  bgColor: string;
  textColor: string;
};

const BUTTON_ROWS = [
  ['(', ')', '/', '*'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
  ['C', '0', '.', 'AC'],
];

const SYMBOL_DISPLAY: Record<string, string> = { '/': '÷', '*': '×', 'C': '⌫' };

export function CalculatorWidget({ resultString, bgColor, textColor }: Props) {
  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        flexDirection: 'column',
        backgroundColor: bgColor as any,
        borderRadius: 16,
        padding: 8,
      }}
    >
      <FlexWidget style={{ height: 60, width: 'match_parent', alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 8 }}>
        <TextWidget
          text={formatExpression(resultString)}
          style={{ fontSize: 28, color: textColor as any, fontWeight: 'bold' }}
        />
      </FlexWidget>

      <FlexWidget style={{ flex: 1, flexDirection: 'column' }}>
        {BUTTON_ROWS.map((row, i) => (
          <FlexWidget key={i} style={{ flexDirection: 'row', flex: 1 }}>
            {row.map((btn) => (
              <FlexWidget
                key={btn}
                style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
                clickAction="PRESS_BUTTON"
                clickActionData={{ button: btn }}
              >
                <TextWidget
                  text={SYMBOL_DISPLAY[btn] ?? btn}
                  style={{ fontSize: 18, color: textColor as any }}
                />
              </FlexWidget>
            ))}
          </FlexWidget>
        ))}
      </FlexWidget>
    </FlexWidget>
  );
}