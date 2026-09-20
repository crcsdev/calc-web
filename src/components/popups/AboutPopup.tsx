import { Linking, Text } from 'react-native';
import { Lang, translations } from '../../data/translations';
import { styles } from '../../styles/styles';
import { Popup } from '../Popup';

type Props = {
  visible: boolean;
  onClose: () => void;
  t: typeof translations['en'];
  lang: Lang;
};

export function AboutPopup({ visible, onClose, t, lang }: Props) {
  return (
    <Popup visible={visible} onClose={onClose}>
      <Text style={styles.popupTitle}>{t.about_title}</Text>
      <Text style={styles.popupItemText}>{t.about_desc}</Text>
      <Text style={styles.popupSubtitle}>{t.about_dev_title}</Text>
      <Text style={styles.popupItemText}>
        {lang === 'pt-BR' ? 'O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no ' : 'CALC is developed by Caio Ronald Carlos da Silva. Check out his profile on '}
        <Text style={styles.popupLink} onPress={() => Linking.openURL('https://github.com/caioronaldsilva')}>GitHub</Text>.
      </Text>
    </Popup>
  );
}