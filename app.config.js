import 'dotenv/config';
var packagejson = require('./package.json');

let Config = {
  apiUrl: `${process.env.API_SERVER_URL}/api/v1`,
  socketUrl: process.env.SOCKET_SERVER_URL,
  termsUrl: 'https://virtualcase.io/termsandconditions',
  privacyUrl: 'https://virtualcase.io/privacy',
  deepLinkingDomain: 'https://blessapp.io',
  revenuecatCredentials: {
    iosRevCatKey: process.env.REVENUE_CAT_IOS_KEY,
    androidRevCatKey: process.env.REVENUE_CAT_ANDROID_KEY,
  },
  googleCredentials: {
    androidClientId: process.env.GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.GOOGLE_IOS_CLIENT_ID,
    expoClientId: process.env.GOOGLE_EXPO_CLIENT_ID,
  },
  facebookCredentials: {
    appId: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    redirectURI: process.env.FACEBOOK_REDIRECT_URI,
  },
};

if (process.env.APP_ENV === 'production') {
  Config.apiUrl = 'https://api-production.blessapp.io/api/v1';
  Config.socketUrl = 'https://socket-production.blessapp.io/';
} else if (process.env.APP_ENV === 'staging') {
  Config.apiUrl = 'https://api-production.blessapp.io/api/v1';
  Config.socketUrl = 'https://socket-production.blessapp.io/';
}

module.exports = () => {
  return {
    expo: {
      name: 'Bless',
      slug: 'bless-app',
      version: packagejson.version,
      currentFullName: '@virtualcase-tech/bless-app',
      originalFullName: '@virtualcase-tech/bless-app',
      orientation: 'portrait',
      icon: './assets/images/icon.png',
      userInterfaceStyle: 'light',
      scheme: 'blessapp',
      splash: {
        image: './assets/images/splash.png',
        resizeMode: 'contain',
        backgroundColor: '#B53865',
      },
      updates: {
        fallbackToCacheTimeout: 0,
        url: 'https://u.expo.dev/1abf519a-a2e5-4aab-993c-9d105a29c2b7',
      },
      assetBundlePatterns: ['**/*'],
      ios: {
        supportsTablet: false,
        bundleIdentifier: 'io.virtualcase.bless',
        buildNumber: '16',
        associatedDomains: ['applinks:blessapp.io'],
        infoPlist: {
          NSCameraUsageDescription:
            'Bless requires access to your camera to let you add pictures to your profile',
          NSPhotoLibraryUsageDescription:
            'Bless needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSPhotoLibraryAddUsageDescription:
            'Bless needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSLocationWhenInUseUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationAlwaysUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationAlwaysAndWhenInUseUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationUsageDescription:
            'Bless requires your location so that we can show you people next you',
        },
      },
      android: {
        adaptiveIcon: {
          foregroundImage: './assets/images/adaptive-icon.png',
          backgroundColor: '#eb5a6d',
        },
        googleServicesFile: './src/config/google-services.json',
        package: 'io.virtualcase.bless',
        versionCode: 16,
        intentFilters: [
          {
            action: 'VIEW',
            autoVerify: true,
            data: [
              {
                scheme: 'https',
                host: 'blessapp.io',
                pathPrefix: '/',
              },
            ],
            category: ['BROWSABLE', 'DEFAULT'],
          },
        ],
      },
      web: {
        favicon: './assets/images/favicon.png',
      },
      owner: 'virtualcase-tech',
      runtimeVersion: {
        policy: 'sdkVersion',
      },
      plugins: [
        'expo-localization',
        'expo-av',
        'expo-apple-authentication',
        [
          '@config-plugins/react-native-branch',
          {
            apiKey: 'key_live_ardhxhebaRAM8OEeF9qUobemsAmwl05x',
            iosAppDomain: 'blessvc.test-app.link',
          },
        ],
      ],
      extra: {
        eas: {
          projectId: '1abf519a-a2e5-4aab-993c-9d105a29c2b7',
        },
        ...Config,
      },
    },
  };
};
