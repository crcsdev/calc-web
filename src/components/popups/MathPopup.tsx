import { Text } from 'react-native';
import { translations } from '../../data/translations';
import { styles } from '../../styles/styles';
import { Popup } from '../Popup';

type Props = {
  visible: boolean;
  onClose: () => void;
  t: typeof translations['en'];
};

export function MathPopup({ visible, onClose, t }: Props) {
  return (
    <Popup visible={visible} onClose={onClose}>
      <Text style={styles.popupTitle}>{t.math_header}</Text>
      <Text style={styles.popupSubtitle}>{t.math_intro_title}</Text>
      <Text style={styles.popupItemText}>{t.math_intro_quote}</Text>

      <Text style={styles.popupSubtitle}>{t.math_pillars_title}</Text>
      <Text style={styles.popupItemText}>{t.math_pillars_intro}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_arithmetic_name} </Text>{t.math_pillar_arithmetic_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_algebra_name} </Text>{t.math_pillar_algebra_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_geometry_name} </Text>{t.math_pillar_geometry_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_calculus_name} </Text>{t.math_pillar_calculus_desc}</Text>

      <Text style={styles.popupSubtitle}>{t.math_arithmetic_title}</Text>
      <Text style={styles.popupItemText}>{t.math_arithmetic_intro}</Text>
      <Text style={styles.popupItemText}>{t.math_ops_intro}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_add_name} </Text>{t.math_op_add_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_sub_name} </Text>{t.math_op_sub_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_mul_name} </Text>{t.math_op_mul_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_div_name} </Text>{t.math_op_div_desc}</Text>
      <Text style={styles.popupItemText}>{t.math_numbers_intro}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_natural_name} </Text>{t.math_num_natural_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_integer_name} </Text>{t.math_num_integer_desc}</Text>
      <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_rational_name} </Text>{t.math_num_rational_desc}</Text>
    </Popup>
  );
}