import { Platform, Dimensions, PixelRatio } from 'react-native';


const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BASE_WIDTH = 414; // adjust if you prefer a different base

export function scale(size) {
  const ratio = SCREEN_WIDTH / BASE_WIDTH;
  return Math.round(PixelRatio.roundToNearestPixel(size * ratio));
}

export const isWeb = Platform.OS === 'web';
export const iconSize = (mobile = 28, web = 20) => (isWeb ? web : scale(mobile));
export const cornerRadius = (mobile = 16, web = 8) => (isWeb ? web : mobile);
export const avatarSize = (mobile = 80, web = 56) => (isWeb ? web : scale(mobile));