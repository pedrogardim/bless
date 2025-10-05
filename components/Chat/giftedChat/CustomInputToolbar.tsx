import { InputToolbar, InputToolbarProps } from 'react-native-gifted-chat';
import { theme } from '../../../tailwind.config';

const CustomInputToolbar = (props: InputToolbarProps<any>) => (
  <InputToolbar
    {...props}
    containerStyle={{
      flexDirection: 'row',
      backgroundColor: theme.extend.colors.background,
      borderTopWidth: 0,
      alignItems: 'center',
      paddingTop: 8
    }}
    accessoryStyle={{
      alignItems: 'center',
      justifyContent: 'center'
    }}
  />
);
export default CustomInputToolbar;
