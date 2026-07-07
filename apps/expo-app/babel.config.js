module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',
      'nativewind/babel',
      [
        'module-resolver',
        {
          alias: {
            uikit: './uikit',
            components: './components',
            store: './src/store',
            utils: './src/utils',
            hooks: './src/hooks',
            assets: './assets',
            context: './src/context'
          }
        }
      ]
    ]
  };
};
