import { ReactNode } from 'react';
import { StyleProp, TextStyle, GestureResponderEvent } from 'react-native';

/**
 * Typography variant types for different text styles
 * @example 'h1' | 'h2' | 'title' | 'subtitle' | 'body' | 'caption' | 'button'
 */
export type Variant =
  | 'h1'
  | 'h2'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'button';

/**
 * Text alignment options
 */
export type TextAlign = 'left' | 'right' | 'center';

/**
 * Text decoration style options
 */
export type TextDecoration = 'none' | 'underline' | 'line-through';

/**
 * Typography component props
 * @interface TypographyProps
 */
export interface TypographyProps {
  /** Typography variant to apply predefined styling */
  variant?: Variant;
  /** Text color (hex, rgb, or color names) */
  color?: string;
  /** Horizontal text alignment */
  textAlign?: TextAlign;
  /** Font weight (100-900 or 'bold', 'normal', etc.) */
  fontWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  /** Letter spacing in pixels */
  letterSpacing?: number;
  /** Text decoration style */
  textDecoration?: TextDecoration;
  /** Maximum number of lines before truncating */
  numberOfLines?: number;
  /** Custom style overrides */
  style?: StyleProp<TextStyle>;
  /** Unique identifier for testing */
  id?: string;
  /** Callback when text is pressed */
  onPress?: (event: GestureResponderEvent) => void;
  /** Text content */
  children: ReactNode;
}
