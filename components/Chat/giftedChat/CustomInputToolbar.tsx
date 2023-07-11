import { InputToolbar, InputToolbarProps } from 'react-native-gifted-chat';

const CustomInputToolbar = (props: InputToolbarProps<any>) => (
  <InputToolbar
    {...props}
    containerStyle={{
      flexDirection: 'row',
      backgroundColor: 'transparent',
      borderTopWidth: 0,
      alignItems: 'center',
    }}
    accessoryStyle={{
      alignItems: 'center',
      justifyContent: 'center',
    }}
  />
);
export default CustomInputToolbar;
