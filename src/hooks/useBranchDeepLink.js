import branch from "react-native-branch";
import { authRequest } from "utils/http";

const useBranchDeepLink = (userId) => {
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

  return {};
};

export default useBranchDeepLink;
