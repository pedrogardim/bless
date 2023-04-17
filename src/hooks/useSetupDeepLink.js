import { useEffect } from 'react';
import * as Linking from 'expo-linking';
import { useDispatch } from 'react-redux';
import { setAppStatusVar } from '@store/appStatusSlice';

const useSetupDeepLink = () => {
  const dispatch = useDispatch();

  const linkParse = url => {
    console.log('>>>>> Linking.parse url', url);
    const data = Linking.parse(url);
    console.log('>>>>> Linking.parse data', data);

    if (data?.path?.includes('affiliate') && data?.queryParams?.id) {
      dispatch(
        setAppStatusVar({
          key: 'affiliateId',
          value: data?.queryParams?.id,
        }),
      );
    }
  };

  const handleDeepLink = event => {
    console.log('>>>>> Linking Listener', event.url);
    linkParse(event.url);
  };

  useEffect(() => {
    // for background/quit events
    const getInitialURL = async () => {
      const initialURL = await Linking.getInitialURL();
      if (initialURL) {
        linkParse(initialURL);
      } else {
        console.log('no initial URL');
      }
    };
    getInitialURL();

    // for foreground events
    Linking.addEventListener('url', handleDeepLink);
    return () => {
      Linking.removeEventListener('url');
    };
  }, []);
};

export default useSetupDeepLink;
