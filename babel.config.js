module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          alias: {
            '@': './src',
            '@models': './src/models',
            '@db': './src/db',
            '@services': './src/services',
            '@controllers': './src/controllers',
            '@stores': './src/stores',
            '@hooks': './src/hooks',
            '@components': './src/components',
            '@constants': './src/constants',
            '@utils': './src/utils',
          },
        },
      ],
    ],
  };
};
