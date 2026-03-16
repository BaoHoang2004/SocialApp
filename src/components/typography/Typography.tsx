import React from 'react';
import { Text } from 'react-native';
import { TypographyProps } from './typography.types';
import {
  TYPOGRAPHY_VARIANTS,
} from './typography.config';

/**
 * Typography component for rendering text with predefined styles
 *
 * @example
 * <Typography variant="h1" color="#1a1a1a">
 *   Welcome
 * </Typography>
 *
 * @param {TypographyProps} props - The component props
 * @returns {JSX.Element} The rendered text element
 */
export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = '#000',
  textAlign = 'left',
  fontWeight,
  letterSpacing,
  numberOfLines,
  style,
  id,
  onPress,
  children,
}) => {
  return (
    <Text
      key={id}
      onPress={onPress}
      numberOfLines={numberOfLines}
      style={[
        TYPOGRAPHY_VARIANTS[variant],
        {
          color,
          textAlign,
          ...(fontWeight && { fontWeight }),
          ...(letterSpacing !== undefined && { letterSpacing }),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};
