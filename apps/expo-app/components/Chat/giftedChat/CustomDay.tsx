import { Day, DayProps } from 'react-native-gifted-chat';
import { ButtonIcon, Input } from 'uikit';

const CustomDay = (props: DayProps) => (
  <Day
    {...props}
    textStyle={{ fontFamily: 'Nunito_400Regular', margin: 8 }}
    dateFormat="DD/MM/YYYY"
  />
);

export default CustomDay;
