import { Pressable, Text } from 'react-native';
import { Lang, translations } from '../../data/translations';
import { styles } from '../../styles/styles';
import { Popup } from '../Popup';

type Props = {
  visible: boolean;
  onClose: () => void;
  t: typeof translations['en'];
  lang: Lang;
  toggleLanguage: () => void;
  openMath: () => void;
  openColors: () => void;
  openAbout: () => void;
};

export function MenuPopup({ visible, onClose, t, lang, toggleLanguage, openMath, openColors, openAbout }: Props) {
  return (
    <Popup visible={visible} onClose={onClose}>
      <Text style={styles.popupTitle}>{t.brand_name}</Text>
      <Pressable onPress={() => { onClose(); openMath(); }}><Text style={styles.popupItemText}>{t.menu_math_basics}</Text></Pressable>
      <Pressable onPress={() => { onClose(); openColors(); }}><Text style={styles.popupItemText}>{t.menu_colors}</Text></Pressable>
      <Pressable onPress={() => { onClose(); openAbout(); }}><Text style={styles.popupItemText}>{t.menu_about}</Text></Pressable>
      <Pressable onPress={toggleLanguage}><Text style={styles.popupItemText}>{lang === 'pt-BR' ? 'English' : 'Português'}</Text></Pressable>
    </Popup>
  );
}