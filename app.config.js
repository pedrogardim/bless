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
      name: 'Agape',
      slug: 'agape',
      version: packagejson.version,
      currentFullName: '@agape-tech/agape',
      originalFullName: '@agape-tech/agape',
      orientation: 'portrait',
      icon: './assets/images/icon.png',
      userInterfaceStyle: 'light',
      scheme: 'agape',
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
        bundleIdentifier: 'com.agape.app',
        buildNumber: '16',
        associatedDomains: ['applinks:blessapp.io'],
        infoPlist: {
          NSCameraUsageDescription:
            'Agape requires access to your camera to let you add pictures to your profile',
          NSPhotoLibraryUsageDescription:
            'Agape needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSPhotoLibraryAddUsageDescription:
            'Agape needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSLocationWhenInUseUsageDescription:
            'Agape requires your location so that we can show you people next you',
          NSLocationAlwaysUsageDescription:
            'Agape requires your location so that we can show you people next you',
          NSLocationAlwaysAndWhenInUseUsageDescription:
            'Agape requires your location so that we can show you people next you',
          NSLocationUsageDescription:
            'Agape requires your location so that we can show you people next you',
        },
      },
      android: {
        adaptiveIcon: {
          foregroundImage: './assets/images/adaptive-icon.png',
          backgroundColor: '#eb5a6d',
        },
        googleServicesFile: './src/config/google-services.json',
        package: 'com.agape.app',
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
      owner: 'agape-tech',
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
          projectId: 'bdba4b60-67fe-4268-bc91-3a7d517907f7',
        },
        ...Config,
      },
    },
  };
};
