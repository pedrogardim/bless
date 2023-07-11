import { ComposerProps } from 'react-native-gifted-chat';
import { ButtonIcon, Input } from 'uikit';

const CustomComposer = (props: ComposerProps) => (
  <>
    <Input
      className="flex-shrink mx-2"
      value={props.text as string}
      onChange={props.onTextChanged}
    />
    {(props.text as string).trim().length === 0 && (
      <ButtonIcon icon="microphone" />
    )}
  </>
);

export default CustomComposer;
