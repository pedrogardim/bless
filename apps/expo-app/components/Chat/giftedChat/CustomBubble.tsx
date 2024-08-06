import { Bubble, BubbleProps, Time, TimeProps } from 'react-native-gifted-chat';
import { theme } from '../../../tailwind.config';

const CustomBubble = (props: BubbleProps<any>) => (
  <Bubble
    {...props}
    renderTime={(props: TimeProps<any>) => (
      <Time
        {...props}
        /* containerStyle={{
          left: { position: 'absolute', bottom: -32 },
          right: { position: 'absolute', bottom: -32 },
        }} */
        timeTextStyle={{
          right: {
            fontFamily: 'Nunito_400Regular'
          },
          left: {
            fontFamily: 'Nunito_400Regular'
          }
        }}
      />
    )}
    wrapperStyle={{
      right: {
        borderRadius: 16,
        borderBottomRightRadius: 0,
        borderTopRightRadius: 16,
        paddingVertical: 4,
        paddingHorizontal: 2,
        marginBottom: 2,
        backgroundColor: theme?.colors?.primary['dark-2']
      },
      left: {
        borderRadius: 16,
        borderBottomLeftRadius: 0,
        borderTopLeftRadius: 16,
        paddingVertical: 4,
        paddingHorizontal: 2,
        marginBottom: 2,
        backgroundColor: theme?.colors?.gray[1]
      }
    }}
    textStyle={{
      right: {
        color: 'white',
        fontFamily: 'Nunito_400Regular'
      },
      left: {
        color: 'white',
        fontFamily: 'Nunito_400Regular'
      }
    }}
  />
);

export default CustomBubble;
