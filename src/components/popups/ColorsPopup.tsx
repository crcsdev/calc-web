import { Pressable, Text, View } from 'react-native';
import { COLORS } from '../../data/colors';
import { TranslationDict } from '../../data/translations';
import { styles } from '../../styles/styles';
import { Popup } from '../Popup';

type Props = {
  visible: boolean;
  onClose: () => void;
  t: TranslationDict;
  onSelectColor: (hex: string) => void;
};

export function ColorsPopup({ visible, onClose, t, onSelectColor }: Props) {
  return (
    <Popup visible={visible} onClose={onClose}>
      <Text style={styles.popupTitle}>{t.menu_colors}</Text>
      {COLORS.map(c => (
        <Pressable key={c.hex} onPress={() => {onSelectColor(c.hex); onClose();}} style={styles.colorRow}>
          <View style={{ width: 24, height: 24, backgroundColor: c.hex, borderRadius: 4 }} />
          <Text style={styles.popupItemText}>{t[`color_${c.name.toLowerCase()}` as keyof typeof t]}</Text>
        </Pressable>
      ))}
    </Popup>
  );
}