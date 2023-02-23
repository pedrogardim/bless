interface Config {
  apiUrl: string;
  socketUrl: string;
  googleCredentials: {
    androidClientId: string;
    iosClientId: string;
    expoClientId: string;
  };
  facebookCredentials: {
    appId: string;
    clientSecret: string;
    redirectURI: string;
  };
}

const urlSettings = {
  // backend in Google Cloud Platform
  production: {
    apiUrl: 'https://bless-servers.uc.r.appspot.com/api/v1',
    socketUrl: 'https://bless-servers.uc.r.appspot.com/',
  },
  // backend local
  development: {
    apiUrl: 'http://192.168.1.40:8080/api/v1',
    socketUrl: 'http://192.168.1.40:8080',
  },
};

// const env = 'development';
const env = 'production';

// const config: Config = settings[env];

const config: Config = {
  googleCredentials: {
    androidClientId:
      '65477860540-uopoeshe7mskq3fbvrhfqubnj0fmbj1r.apps.googleusercontent.com',
    iosClientId:
      '65477860540-bm6ni9lit9fkrhkor9qvlabsqf1rp49p.apps.googleusercontent.com',
    expoClientId:
      '65477860540-tpotth7l1uhmrdkj2hqqrel95dvtr2sh.apps.googleusercontent.com',
  },
  facebookCredentials: {
    appId: '694630401831865',
    clientSecret: 'a43ba3bc5fb62848ba87c1e2aaf6e64d',
    redirectURI: 'https://auth.expo.io/@virtualcase-apps/bless-app',
  },
  ...urlSettings[env],
};

export default config;
