import { Dimensions } from 'react-native';

const STANDARD_SCREEN_WIDTH = 380;

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export const WIDTH = SCREEN_WIDTH ;
export const rem = (value: number) => (value * SCREEN_WIDTH) / STANDARD_SCREEN_WIDTH;
