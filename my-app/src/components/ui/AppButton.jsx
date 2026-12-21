import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import colors from '../../constants/colors';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  style,
}) {
  const variants = {
    primary: { backgroundColor: colors.primary, color: '#FFFFFF' },
    secondary: { backgroundColor: colors.secondary, color: colors.primary },
    outline: { backgroundColor: 'transparent', color: colors.primary, borderWidth: 1, borderColor: colors.primary },
    danger: { backgroundColor: colors.error, color: '#FFFFFF' },
  };

  const sizes = {
    sm: { paddingVertical: 8, paddingHorizontal: 12 },
    md: { paddingVertical: 12, paddingHorizontal: 18 },
    lg: { paddingVertical: 16, paddingHorizontal: 24 },
  };

  const buttonStyle = variants[variant] || variants.primary;
  const sizeStyle = sizes[size] || sizes.md;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        buttonStyle,
        sizeStyle,
        style,
        (disabled || loading) && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={buttonStyle.color} />
      ) : (
        <>
          {leftIcon}
          <Text style={[styles.text, { color: buttonStyle.color }]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  text: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.5,
  },
});