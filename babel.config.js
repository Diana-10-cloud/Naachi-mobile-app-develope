module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@assets': './src/assets',
          '@config': './src/config',
          '@controllers': './src/controllers',
          '@models': './src/models',
          '@views': './src/views',
          '@utils': './src/utils',
          '@utilis': './src/utilis',
          '@enums': './src/enums',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
