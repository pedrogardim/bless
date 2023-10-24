import { View } from 'react-native';
import { ComposerProps, Composer } from 'react-native-gifted-chat';
import { Input } from 'uikit';
import AudioRecorder, { AudioRecorderProps } from './AudioRecorder';

interface CustomComoserProps extends ComposerProps, AudioRecorderProps {
  setInputToolbarHeight: React.Dispatch<React.SetStateAction<number>>;
  onFocus: () => void;
  onBlur: () => void;
}

const CustomComposer = (props: CustomComoserProps) => {
  const {
    text,
    onTextChanged,
    onRecorded,
    isRecording,
    setIsRecording,
    onFocus,
    onBlur
  } = props;
  return (
    <View className="flex-row items-end flex-1">
      <Input
        type="textarea"
        className="flex-shrink mx-2"
        value={text as string}
        onChange={onTextChanged}
        onLayout={event => {
          const height = event.nativeEvent.layout.height;
          props.setInputToolbarHeight(height);
        }}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      {(props.text as string).trim().length === 0 && (
        <AudioRecorder
          onRecorded={onRecorded}
          isRecording={isRecording}
          setIsRecording={setIsRecording}
        />
      )}
    </View>
  );
};

export default CustomComposer;
