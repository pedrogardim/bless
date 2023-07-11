import { View } from 'react-native';
import { Send, SendProps } from 'react-native-gifted-chat';

import { ButtonIcon, Icon } from 'uikit';
import { theme } from '../../../tailwind.config';

const CustomSend = (props: SendProps<any>) => (
  <Send
    {...props}
    sendButtonProps={{
      style: {
        marginBottom: 5,
        padding: 8,
      },
    }}
  >
    <Icon name="send" className="text-h3" />
  </Send>
);

export default CustomSend;
