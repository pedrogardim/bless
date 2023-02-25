module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    env: {
      production: {
        plugins: ['react-native-paper/babel'],
      },
    },
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@store': './src/store',
            '@ui': './src/ui',
            '@hooks': './src/hooks',
          },
        },
      ],
    ],
  };
};
