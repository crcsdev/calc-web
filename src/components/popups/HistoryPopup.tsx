import { Pressable, Text } from 'react-native';
import { translations } from '../../data/translations';
import { HistoryEntry } from '../../hooks/useHistory';
import { styles } from '../../styles/styles';
import { formatExpression } from '../../utils/calculatorEngine';
import { Popup } from '../Popup';

type Props = {
  visible: boolean;
  onClose: () => void;
  t: typeof translations['en'];
  historyEntries: HistoryEntry[];
  clearHistory: () => void;
  onSelectEntry: (result: string) => void;
};

export function HistoryPopup({ visible, onClose, t, historyEntries, clearHistory, onSelectEntry }: Props) {
  return (
    <Popup visible={visible} onClose={onClose}>
      <Text style={styles.popupTitle}>{t.history}</Text>
      <Pressable onPress={clearHistory} style={{ marginBottom: 12 }}>
        <Text style={styles.popupClearText}>{t.clear_history}</Text>
      </Pressable>
      {[...historyEntries].reverse().map((entry, i) => (
        <Pressable key={historyEntries.length - 1 - i} onPress={() => onSelectEntry(entry.result)}>
          <Text style={styles.popupItemText}>{formatExpression(entry.expression)} = {formatExpression(entry.result)}</Text>
        </Pressable>
      ))}
    </Popup>
  );
}