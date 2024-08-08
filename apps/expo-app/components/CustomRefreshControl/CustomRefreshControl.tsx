import { RefreshControl, RefreshControlProps } from 'react-native';

import { theme } from '../../tailwind.config';

const CustomRefreshControl = (props: RefreshControlProps) => {
  return <RefreshControl {...props} tintColor={theme.extend.colors.gray[4]} />;
};

export default CustomRefreshControl;
