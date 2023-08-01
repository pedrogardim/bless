import { ComposerProps } from 'react-native-gifted-chat';
import { ButtonIcon, Input } from 'uikit';
import AudioRecorder, { AudioRecorderProps } from './AudioRecorder';

const CustomComposer = (props: ComposerProps & AudioRecorderProps) => {
  const { text, onTextChanged, onRecorded, isRecording, setIsRecording } =
    props;
  return (
    <>
      <Input
        className="flex-shrink mx-2"
        value={text as string}
        onChange={onTextChanged}
      />
      {(props.text as string).trim().length === 0 && (
        <AudioRecorder
          onRecorded={onRecorded}
          isRecording={isRecording}
          setIsRecording={setIsRecording}
        />
      )}
    </>
  );
};

export default CustomComposer;
