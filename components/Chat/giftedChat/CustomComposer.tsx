import { View } from "react-native";
import { ComposerProps } from "react-native-gifted-chat";
import { Input } from "uikit";

interface CustomComoserProps extends ComposerProps {
  onFocus?: () => void;
  onBlur?: () => void;
}

const CustomComposer = (props: CustomComoserProps) => {
  const { text, onTextChanged, onFocus = () => {}, onBlur = () => {} } = props;
  return (
    <View className="flex-row items-end flex-1">
      <Input
        className="flex-1 mx-2"
        value={text as string}
        onChange={onTextChanged}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </View>
  );
};

export default CustomComposer;
