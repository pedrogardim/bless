import { Actions, ActionsProps } from 'react-native-gifted-chat';

import { Icon } from 'uikit';
import { useTranslation } from 'react-i18next';

interface CustomActionsProps {
  sendImage: (isCamera?: boolean) => void;
}

const CustomActions = (props: ActionsProps & CustomActionsProps) => {
  const { t } = useTranslation();
  return (
    <Actions
      {...props}
      options={{
        [t('profile.photoSelector.launchCamera')]: () => props.sendImage(true),
        [t('profile.photoSelector.fromGallery')]: () => props.sendImage(false),
        [t('ui.cancel')]: () => {}
      }}
      icon={() => <Icon name="camera" />}
    />
  );
};

export default CustomActions;
