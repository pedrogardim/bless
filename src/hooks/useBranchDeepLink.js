import branch from 'react-native-branch';
// import { Alert } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import queryString from 'query-string';

const useBranchDeepLink = () => {
  // const linkParse = uri => {
  //   const parsed = queryString.parseUrl(uri);
  //   //URI contem deeplink que não passa por branch.io
  //   console.log('>>>>>> parsed', parsed);
  //   // para futuro uso de deeplink normal
  // };

  // listener
  /*
  branch.subscribe({
    onOpenStart: ({ uri, cachedInitialEvent }) => {
      console.log(
        'subscribe onOpenStart, will open ' +
          uri +
          ' cachedInitialEvent is ' +
          cachedInitialEvent,
      );
    },
    onOpenComplete: ({ error, params, uri }) => {
      if (error) {
        console.log(
          'subscribe onOpenComplete, Error from opening uri: ' +
            uri +
            ' error: ' +
            error,
        );
        return;
      }
      if (params) {
        // console.log('>>> params', params);
        if (!params['+clicked_branch_link']) {
          if (params['+non_branch_link']) {
            // console.log('non_branch_link: ' + uri);
            if (uri) {
              linkParse(uri);
            }
            // Route based on non-Branch links
            return;
          }
          // // handle params
          // let deepLinkPath = params.$deeplink_path;
          // console.log('>>> deepLinkPath', deepLinkPath);

          // let canonicalUrl = params.$canonical_url;
          // console.log('>>> canonicalUrl', canonicalUrl);
          // // Route based on Branch link data
        }
      }
    },
  });
*/

  const getAffiliateId = async () => {
    let latestParams = await branch.getLatestReferringParams(); // params from last open
    console.log('>>> latestParams', latestParams);

    let installParams = await branch.getFirstReferringParams(); // params from original install
    console.log('>>> installParams ', installParams);
    console.log(
      '>>> installParams AffiliateId: ',
      installParams?.['~campaign']
    );

    return installParams?.['~campaign'];

    // if (installParams?.['~campaign']) {
    //   Alert.alert('useBranch', installParams?.['~campaign']);
    //   await AsyncStorage.setItem('affiliateId', installParams?.['~campaign']);
    // }
  };

  const getAffiliateUrl = async () => {
    const branchUniversalObject = await branch.createBranchUniversalObject(
      'canonicalIdentifier223',
      {
        title: 'Your Content Title',
        contentDescription: 'Your Content Description',
        contentMetadata: {
          customMetadata: {
            name: 'John'
          }
        }
      }
    );

    const linkProperties = {
      feature: 'sharing',
      channel: 'facebook',
      campaign: 'content 123 launch'
    };

    let controlParams = {
      $deeplink_path: 'page'
    };

    const { url } = await branchUniversalObject.generateShortUrl(
      linkProperties,
      controlParams
    );
    return url;
  };

  return {
    getAffiliateId,
    getAffiliateUrl
  };
};

export default useBranchDeepLink;
