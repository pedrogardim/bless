interface Config {
  apiUrl: string;
  socketUrl: string;
  expo: {
    androidClientId: string;
    iosClientId: string;
    expoClientId: string;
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
  expo: {
    androidClientId:
      '65477860540-uopoeshe7mskq3fbvrhfqubnj0fmbj1r.apps.googleusercontent.com',
    iosClientId:
      '65477860540-bm6ni9lit9fkrhkor9qvlabsqf1rp49p.apps.googleusercontent.com',
    expoClientId:
      '65477860540-tpotth7l1uhmrdkj2hqqrel95dvtr2sh.apps.googleusercontent.com',
  },
  ...urlSettings[env],
};

export default config;
