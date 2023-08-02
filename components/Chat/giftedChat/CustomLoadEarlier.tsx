import { LoadEarlier, LoadEarlierProps } from 'react-native-gifted-chat';

import { useTranslation } from 'react-i18next';

const CustomLoadEarlier = (props: LoadEarlierProps) => {
  const { t } = useTranslation();
  return <LoadEarlier {...props} label={t('chat.loadMoreMessages')} />;
};

export default CustomLoadEarlier;
