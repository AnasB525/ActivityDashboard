import { StyleSheet } from 'react-native';
import { rem } from './scale';

type StyleObject = {
  [key: string]: any;
};

export const createStyles = (styles: StyleObject) => {
  const convertedStyles: StyleObject = {};

  for (const key in styles) {
    if (typeof styles[key] === 'object' && !Array.isArray(styles[key])) {
      convertedStyles[key] = createStyles(styles[key]);
    } else if (typeof styles[key] === 'string' && styles[key].endsWith('rem')) {
      const numericValue = parseFloat(styles[key].replace('rem', ''));
      convertedStyles[key] = rem(numericValue);
    } else {
      convertedStyles[key] = styles[key];
    }
  }

  return StyleSheet.create(convertedStyles);
};
