import { Actions, ActionsProps } from 'react-native-gifted-chat';

import { Icon } from 'uikit';
import { useTranslation } from 'react-i18next';

const CustomActions = (props: ActionsProps) => {
  const { t } = useTranslation();
  return (
    <Actions
      {...props}
      options={{
        // [t('profile.photoSelector.launchCamera')]: () => sendImage(true),
        // [t('profile.photoSelector.fromGallery')]: () => sendImage(false),
        [t('profile.photoSelector.launchCamera')]: () => {},
        [t('profile.photoSelector.fromGallery')]: () => {},
        [t('ui.cancel')]: () => {},
      }}
      icon={() => <Icon name="camera" />}
    />
  );
};

export default CustomActions;
