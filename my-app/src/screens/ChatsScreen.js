import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const chats = [
  { id: '1', name: 'Александр', message: 'Товар ещё доступен?' },
  { id: '2', name: 'Мария', message: 'Спасибо за покупку!' },
  { id: '3', name: 'Дмитрий', message: 'Можем встретиться завтра' },
];

export default function ChatsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Сообщения</Text>

      {chats.map(chat => (
        <View key={chat.id} style={styles.card}>
          <Text style={styles.name}>{chat.name}</Text>
          <Text>{chat.message}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,padding: 20,paddingTop: 55,backgroundColor: '#F7F7FA',
  },
  title: {
    fontSize: 26,fontWeight: 'bold',marginBottom: 20,color: '#6750A4',
  },
  card: {
    backgroundColor: 'white',padding: 15, marginBottom: 10, borderRadius: 10,
  },
  name: {
    fontWeight: 'bold',marginBottom: 5,
  },
});