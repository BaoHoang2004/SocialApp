import { TextStyle } from 'react-native';
import { Variant } from './typography.types';

/**
 * Font family definitions
 */
export const FONT_FAMILY = {
  regular: 'Roboto-Regular',
  medium: 'Roboto-Medium',
  bold: 'Roboto-Bold',
  light: 'Roboto-Light',
} as const;

/**
 * Typography variants with predefined styles
 * Each variant includes fontSize, lineHeight, and fontFamily
 */
export const TYPOGRAPHY_VARIANTS = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: FONT_FAMILY.bold,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontFamily: FONT_FAMILY.bold,
  },
  title: {
    fontSize: 16,
    lineHeight: 28,
    fontFamily: FONT_FAMILY.bold,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONT_FAMILY.medium,
  },
  body: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: FONT_FAMILY.regular,
  },
  button: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: FONT_FAMILY.bold,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: FONT_FAMILY.regular,
  },
} as const satisfies Record<Variant, TextStyle>;

