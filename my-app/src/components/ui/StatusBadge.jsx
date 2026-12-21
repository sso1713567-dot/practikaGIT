import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const getStatusConfig = (status) => {
  const statuses = {
    pending: { title: 'На проверке', color: '#9A6700', background: '#FFF0C2' },
    in_progress: { title: 'В процессе', color: '#2457A6', background: '#DCEBFF' },
    completed: { title: 'Завершено', color: '#267344', background: '#DDF5E5' },
    cancelled: { title: 'Отменено', color: '#B42318', background: '#FEE4E2' },
  };

  return statuses[status] || statuses.pending;
};

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.background }]}>
      <Text style={[styles.text, { color: config.color }]}>
        {config.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});