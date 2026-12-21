import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import colors from '../../constants/colors';

export default function AppCard({ children, onPress, style }) {
  const content = (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );

  return onPress ? (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      {content}
    </TouchableOpacity>
  ) : content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
});